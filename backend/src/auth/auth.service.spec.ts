import { Test } from '@nestjs/testing';
import { UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { AuthService } from './auth.service';
import { PrismaService } from '@/prisma/prisma.service';

jest.mock('bcrypt');

const mockedBcrypt = bcrypt as jest.Mocked<typeof bcrypt>;

describe('AuthService', () => {
  let service: AuthService;
  let prisma: {
    user: {
      findUnique: jest.Mock;
      findFirst: jest.Mock;
      update: jest.Mock;
      create: jest.Mock;
    };
  };

  beforeEach(async () => {
    prisma = {
      user: {
        findUnique: jest.fn(),
        findFirst: jest.fn(),
        update: jest.fn().mockResolvedValue({}),
        create: jest.fn(),
      },
    };

    const moduleRef = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: PrismaService, useValue: prisma },
        { provide: JwtService, useValue: { sign: () => 'signed.jwt.token' } },
      ],
    }).compile();

    service = moduleRef.get(AuthService);
  });

  afterEach(() => jest.clearAllMocks());

  describe('login lockout', () => {
    it('locks the account after the 5th consecutive failed attempt', async () => {
      const user = {
        id: 'u1',
        email: 'a@b.com',
        password: 'hashed',
        isActive: true,
        lockoutExpiry: null,
        failedLoginAttempts: 4,
      };
      prisma.user.findUnique.mockResolvedValue(user);
      mockedBcrypt.compare.mockResolvedValue(false as never);

      await expect(
        service.login({ email: 'a@b.com', password: 'wrong' }),
      ).rejects.toBeInstanceOf(UnauthorizedException);

      // handleFailedLogin should set a lockoutExpiry on the 5th attempt.
      const updateCall = prisma.user.update.mock.calls.find(
        ([arg]) => arg?.data?.lockoutExpiry instanceof Date,
      );
      expect(updateCall).toBeDefined();
      expect(updateCall[0].data.failedLoginAttempts).toBe(5);
    });

    it('rejects login while a lockout is still active', async () => {
      prisma.user.findUnique.mockResolvedValue({
        id: 'u1',
        email: 'a@b.com',
        password: 'hashed',
        isActive: true,
        lockoutExpiry: new Date(Date.now() + 60_000),
        failedLoginAttempts: 5,
      });

      await expect(
        service.login({ email: 'a@b.com', password: 'whatever' }),
      ).rejects.toThrow(/locked/i);
      expect(mockedBcrypt.compare).not.toHaveBeenCalled();
    });
  });

  describe('requestPasswordReset', () => {
    it('never returns the reset token and does not leak account existence', async () => {
      prisma.user.findUnique.mockResolvedValue({
        id: 'u1',
        email: 'a@b.com',
      });
      mockedBcrypt.hash.mockResolvedValue('hashed-token' as never);

      const result = await service.requestPasswordReset('a@b.com');

      expect(result).not.toHaveProperty('resetToken');
      expect(result).not.toHaveProperty('token');
      expect(result.message).toMatch(/if an account/i);
    });

    it('returns the same generic message for an unknown email', async () => {
      prisma.user.findUnique.mockResolvedValue(null);

      const result = await service.requestPasswordReset('missing@b.com');

      expect(result.message).toMatch(/if an account/i);
      expect(prisma.user.update).not.toHaveBeenCalled();
    });
  });
});
