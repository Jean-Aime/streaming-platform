import {
  Injectable,
  Logger,
  BadRequestException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '@/prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { randomBytes } from 'crypto';

const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 30 * 60 * 1000; // 30 minutes

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto) {
    const { email, username, password, firstName, lastName } = registerDto;

    const existingUser = await this.prisma.user.findFirst({
      where: {
        OR: [{ email }, { username }],
      },
    });

    if (existingUser) {
      throw new BadRequestException('Email or username already exists');
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await this.prisma.user.create({
      data: {
        email,
        username,
        password: hashedPassword,
        firstName,
        lastName,
      },
    });

    const token = this.jwtService.sign(
      {
        sub: user.id,
        email: user.email,
        username: user.username,
        role: user.role,
      },
      {
        issuer: 'streaming-platform',
        audience: 'streaming-platform-users',
      },
    );

    return {
      id: user.id,
      email: user.email,
      username: user.username,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      token,
    };
  }

  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;

    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Temporary lockout from too many failed attempts.
    if (user.lockoutExpiry && user.lockoutExpiry > new Date()) {
      throw new UnauthorizedException(
        'Account temporarily locked due to too many failed login attempts. Please try again later.',
      );
    }

    // Account disabled by an administrator (ban) — no lockout expiry set.
    if (!user.isActive && !user.lockoutExpiry) {
      throw new UnauthorizedException('Account is disabled');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      await this.handleFailedLogin(user.id);
      throw new UnauthorizedException('Invalid credentials');
    }

    // Successful login — clear any failed-attempt state.
    await this.resetFailedLoginAttempts(user.id);

    const token = this.jwtService.sign(
      {
        sub: user.id,
        email: user.email,
        username: user.username,
        role: user.role,
      },
      {
        issuer: 'streaming-platform',
        audience: 'streaming-platform-users',
      },
    );

    return {
      id: user.id,
      email: user.email,
      username: user.username,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      token,
    };
  }

  async validateUser(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        username: true,
        firstName: true,
        lastName: true,
        role: true,
        isActive: true,
      },
    });

    if (!user || !user.isActive) {
      throw new UnauthorizedException('User not found or inactive');
    }

    return user;
  }

  async refreshToken(userId: string) {
    const user = await this.validateUser(userId);

    const token = this.jwtService.sign(
      {
        sub: user.id,
        email: user.email,
        username: user.username,
        role: user.role,
      },
      {
        issuer: 'streaming-platform',
        audience: 'streaming-platform-users',
      },
    );

    return { token };
  }

  async requestPasswordReset(email: string) {
    const genericResponse = {
      message:
        'If an account with that email exists, a password reset link has been sent.',
    };

    const user = await this.prisma.user.findUnique({ where: { email } });
    // Do not reveal whether the email exists (prevents user enumeration).
    if (!user) {
      return genericResponse;
    }

    const resetToken = randomBytes(32).toString('hex');
    const resetTokenHash = await bcrypt.hash(resetToken, 10);
    const resetTokenExpiry = new Date(Date.now() + 24 * 60 * 60 * 1000);

    await this.prisma.user.update({
      where: { id: user.id },
      data: {
        resetToken: resetTokenHash,
        resetTokenExpiry,
      },
    });

    // TODO: integrate an email provider and send `resetToken` to the user.
    // The raw token is never returned in the API response.
    if (process.env.NODE_ENV !== 'production') {
      this.logger.debug(
        `Password reset token for ${user.email}: ${resetToken}`,
      );
    }

    return genericResponse;
  }

  async resetPassword(resetToken: string, newPassword: string) {
    const user = await this.prisma.user.findFirst({
      where: {
        resetTokenExpiry: { gt: new Date() },
      },
    });

    if (!user) {
      throw new BadRequestException('Invalid or expired reset token');
    }

    const isValidToken = await bcrypt.compare(resetToken, user.resetToken || '');
    if (!isValidToken) {
      throw new BadRequestException('Invalid reset token');
    }

    const hashedPassword = await bcrypt.hash(newPassword, 12);
    await this.prisma.user.update({
      where: { id: user.id },
      data: {
        password: hashedPassword,
        resetToken: null,
        resetTokenExpiry: null,
      },
    });

    return { message: 'Password reset successfully' };
  }

  async verifyEmail(userId: string) {
    await this.prisma.user.update({
      where: { id: userId },
      data: { emailVerified: true },
    });

    return { message: 'Email verified successfully' };
  }

  async handleFailedLogin(userId: string) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) return;

    const failedAttempts = (user.failedLoginAttempts || 0) + 1;

    if (failedAttempts >= MAX_FAILED_ATTEMPTS) {
      // Temporary, self-expiring lockout. `isActive` is reserved for
      // administrator bans so the account is not permanently disabled.
      await this.prisma.user.update({
        where: { id: userId },
        data: {
          lockoutExpiry: new Date(Date.now() + LOCKOUT_DURATION_MS),
          failedLoginAttempts: failedAttempts,
        },
      });
      return;
    }

    await this.prisma.user.update({
      where: { id: userId },
      data: { failedLoginAttempts: failedAttempts },
    });
  }

  async resetFailedLoginAttempts(userId: string) {
    await this.prisma.user.update({
      where: { id: userId },
      data: { failedLoginAttempts: 0, lockoutExpiry: null },
    });
  }
}
