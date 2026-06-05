# 🔧 BACKEND DEVELOPMENT PLAN - STREAMING PLATFORM

**Status:** Phase 1 - Foundation  
**Timeline:** 4 Weeks  
**Focus:** API Completeness, Performance, Security  
**Quality Standard:** Enterprise-Grade

---

## 📋 TABLE OF CONTENTS

1. [Backend Architecture](#backend-architecture)
2. [Week 1: Database & Foundation](#week-1-database--foundation)
3. [Week 2: Core Modules](#week-2-core-modules)
4. [Week 3: Advanced Features](#week-3-advanced-features)
5. [Week 4: Security & Deployment](#week-4-security--deployment)
6. [API Endpoints Reference](#api-endpoints-reference)
7. [Testing Strategy](#testing-strategy)

---

## 🏗️ BACKEND ARCHITECTURE

```
streaming-platform-backend/
├── src/
│   ├── auth/                            # Authentication module
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   ├── auth.module.ts
│   │   ├── strategies/
│   │   │   └── jwt.strategy.ts
│   │   ├── guards/
│   │   │   └── jwt-auth.guard.ts
│   │   └── dto/
│   │       ├── login.dto.ts
│   │       └── register.dto.ts
│   │
│   ├── users/                           # User management
│   │   ├── users.controller.ts
│   │   ├── users.service.ts
│   │   ├── users.module.ts
│   │   └── dto/
│   │       └── update-user.dto.ts
│   │
│   ├── movies/                          # Movie module
│   │   ├── movies.controller.ts
│   │   ├── movies.service.ts
│   │   ├── movies.module.ts
│   │   └── dto/
│   │       ├── create-movie.dto.ts
│   │       └── update-movie.dto.ts
│   │
│   ├── series/                          # Series module
│   │   ├── series.controller.ts
│   │   ├── series.service.ts
│   │   ├── series.module.ts
│   │   └── dto/
│   │       ├── create-series.dto.ts
│   │       └── update-series.dto.ts
│   │
│   ├── streaming/                       # Video streaming
│   │   ├── streaming.controller.ts
│   │   ├── streaming.service.ts
│   │   ├── bunny-stream.service.ts
│   │   ├── streaming.module.ts
│   │   └── dto/
│   │       └── upload-video.dto.ts
│   │
│   ├── watchlist/                       # Watchlist module
│   │   ├── watchlist.controller.ts
│   │   ├── watchlist.service.ts
│   │   ├── watchlist.module.ts
│   │   └── dto/
│   │       └── add-watchlist.dto.ts
│   │
│   ├── watch-history/                   # Watch history
│   │   ├── watch-history.controller.ts
│   │   ├── watch-history.service.ts
│   │   ├── watch-history.module.ts
│   │   └── dto/
│   │       └── add-history.dto.ts
│   │
│   ├── ratings/                         # Ratings module
│   │   ├── ratings.controller.ts
│   │   ├── ratings.service.ts
│   │   ├── ratings.module.ts
│   │   └── dto/
│   │       └── create-rating.dto.ts
│   │
│   ├── comments/                        # Comments module
│   │   ├── comments.controller.ts
│   │   ├── comments.service.ts
│   │   ├── comments.module.ts
│   │   └── dto/
│   │       └── create-comment.dto.ts
│   │
│   ├── notifications/                   # Notifications
│   │   ├── notifications.controller.ts
│   │   ├── notifications.service.ts
│   │   ├── notifications.module.ts
│   │   └── dto/
│   │       └── create-notification.dto.ts
│   │
│   ├── analytics/                       # Analytics module
│   │   ├── analytics.controller.ts
│   │   ├── analytics.service.ts
│   │   └── analytics.module.ts
│   │
│   ├── admin/                           # Admin module
│   │   ├── admin.controller.ts
│   │   ├── admin.service.ts
│   │   └── admin.module.ts
│   │
│   ├── recommendations/                 # Recommendations
│   │   ├── recommendations.controller.ts
│   │   ├── recommendations.service.ts
│   │   └── recommendations.module.ts
│   │
│   ├── ads/                             # Ads module
│   │   ├── ads.controller.ts
│   │   ├── ads.service.ts
│   │   ├── ads.module.ts
│   │   └── dto/
│   │       ├── create-ad.dto.ts
│   │       └── update-ad.dto.ts
│   │
│   ├── categories/                      # Categories
│   │   ├── categories.controller.ts
│   │   ├── categories.service.ts
│   │   └── categories.module.ts
│   │
│   ├── genres/                          # Genres
│   │   ├── genres.controller.ts
│   │   ├── genres.service.ts
│   │   └── genres.module.ts
│   │
│   ├── prisma/                          # Database module
│   │   └── prisma.service.ts
│   │
│   ├── common/                          # Shared utilities
│   │   ├── filters/
│   │   │   └── http-exception.filter.ts
│   │   ├── pipes/
│   │   │   └── validation.pipe.ts
│   │   ├── decorators/
│   │   │   └── current-user.decorator.ts
│   │   ├── guards/
│   │   │   ├── roles.guard.ts
│   │   │   └── admin.guard.ts
│   │   ├── interceptors/
│   │   │   └── logging.interceptor.ts
│   │   ├── middleware/
│   │   │   ├── rate-limit.middleware.ts
│   │   │   └── request-logging.middleware.ts
│   │   └── utils/
│   │       ├── pagination.util.ts
│   │       └── cache.util.ts
│   │
│   ├── app.module.ts                    # Root module
│   └── main.ts                          # Entry point
│
├── prisma/
│   ├── schema.prisma                    # Database schema
│   ├── migrations/                      # Database migrations
│   └── seed.ts                          # Seed script
│
├── test/
│   ├── jest-e2e.json
│   └── app.e2e-spec.ts
│
├── Dockerfile
├── docker-compose.yml
├── .env.example
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🚀 WEEK 1: DATABASE & FOUNDATION

### **Day 1-2: Database Setup**

#### PostgreSQL Installation
```bash
# macOS
brew install postgresql@15

# Windows (using chocolatey)
choco install postgresql15

# Start PostgreSQL
brew services start postgresql@15

# Create database
createdb streaming_platform
```

#### Prisma Setup
```bash
cd streaming-platform-backend

# Install dependencies
npm install

# Initialize Prisma
npx prisma init

# Create .env file
cp .env.example .env

# Configure DATABASE_URL in .env
DATABASE_URL="postgresql://postgres:password@localhost:5432/streaming_platform"
```

#### Database Schema
```prisma
// prisma/schema.prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id        String     @id @default(cuid())
  email     String     @unique
  username  String     @unique
  password  String
  firstName String?
  lastName  String?
  avatar    String?
  role      UserRole   @default(USER)
  isActive  Boolean    @default(true)
  emailVerified Boolean @default(false)
  createdAt DateTime   @default(now())
  updatedAt DateTime   @updatedAt

  watchHistory  WatchHistory[]
  watchlist     Watchlist[]
  ratings       Rating[]
  comments      Comment[]
  notifications Notification[]

  @@map("users")
  @@index([email])
  @@index([username])
  @@index([createdAt])
}

enum UserRole {
  USER
  ADMIN
  MODERATOR
}

model Movie {
  id          String   @id @default(cuid())
  title       String
  description String
  posterUrl   String
  bannerUrl   String
  trailerUrl  String?
  duration    Int
  releaseDate DateTime
  rating      Float    @default(0)
  views       Int      @default(0)
  language    String   @default("en")
  subtitles   String[] @default([])
  cast        String[]
  director    String
  genre       Genre[]
  status      ContentStatus @default(PUBLISHED)
  
  bunnyStreamId String?
  bunnyStreamUrl String?
  hlsUrl      String?
  
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  watchHistory  WatchHistory[]
  watchlist     Watchlist[]
  ratings       Rating[]
  comments      Comment[]
  ads           Ad[]

  @@map("movies")
  @@index([status])
  @@index([releaseDate])
  @@index([createdAt])
  @@fulltext([title, description])
}

model Series {
  id          String   @id @default(cuid())
  title       String
  description String
  posterUrl   String
  bannerUrl   String
  trailerUrl  String?
  releaseDate DateTime
  rating      Float    @default(0)
  views       Int      @default(0)
  language    String   @default("en")
  cast        String[]
  director    String
  genre       Genre[]
  status      ContentStatus @default(PUBLISHED)
  
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  episodes    Episode[]
  watchHistory WatchHistory[]
  watchlist   Watchlist[]
  ratings     Rating[]
  comments    Comment[]

  @@map("series")
  @@index([status])
  @@index([createdAt])
}

model Episode {
  id        String   @id @default(cuid())
  seriesId  String
  series    Series   @relation(fields: [seriesId], references: [id], onDelete: Cascade)
  title     String
  description String
  episodeNumber Int
  seasonNumber Int
  duration  Int
  posterUrl String
  hlsUrl    String?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("episodes")
  @@index([seriesId])
}

model Genre {
  id    String @id @default(cuid())
  name  String @unique
  slug  String @unique
  movies Movie[]
  series Series[]

  @@map("genres")
}

model Category {
  id    String @id @default(cuid())
  name  String @unique
  slug  String @unique
  movies Movie[]

  @@map("categories")
}

model Rating {
  id        String   @id @default(cuid())
  userId    String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  movieId   String
  movie     Movie    @relation(fields: [movieId], references: [id], onDelete: Cascade)
  rating    Int
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@unique([userId, movieId])
  @@map("ratings")
  @@index([userId])
  @@index([movieId])
}

model Comment {
  id        String   @id @default(cuid())
  userId    String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  movieId   String
  movie     Movie    @relation(fields: [movieId], references: [id], onDelete: Cascade)
  content   String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("comments")
  @@index([userId])
  @@index([movieId])
  @@index([createdAt])
}

model Watchlist {
  id        String   @id @default(cuid())
  userId    String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  movieId   String?
  movie     Movie?   @relation(fields: [movieId], references: [id], onDelete: Cascade)
  seriesId  String?
  series    Series?  @relation(fields: [seriesId], references: [id], onDelete: Cascade)
  addedAt   DateTime @default(now())

  @@unique([userId, movieId, seriesId])
  @@map("watchlist")
  @@index([userId])
  @@index([movieId])
  @@index([seriesId])
}

model WatchHistory {
  id        String   @id @default(cuid())
  userId    String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  movieId   String?
  movie     Movie?   @relation(fields: [movieId], references: [id], onDelete: Cascade)
  seriesId  String?
  series    Series?  @relation(fields: [seriesId], references: [id], onDelete: Cascade)
  progress  Int
  duration  Int
  watchedAt DateTime @default(now())

  @@map("watch_history")
  @@index([userId])
  @@index([movieId])
  @@index([seriesId])
  @@index([watchedAt])
}

model Notification {
  id        String   @id @default(cuid())
  userId    String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  title     String
  message   String
  type      NotificationType
  read      Boolean  @default(false)
  createdAt DateTime @default(now())

  @@map("notifications")
  @@index([userId])
  @@index([read])
  @@index([createdAt])
}

enum NotificationType {
  INFO
  WARNING
  ERROR
  SUCCESS
}

model Ad {
  id        String   @id @default(cuid())
  title     String
  imageUrl  String
  targetUrl String
  placement String
  isActive  Boolean  @default(true)
  impressions Int    @default(0)
  clicks    Int      @default(0)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  movies    Movie[]

  @@map("ads")
  @@index([isActive])
  @@index([placement])
}

enum ContentStatus {
  PUBLISHED
  DRAFT
  ARCHIVED
}
```

#### Run Migrations
```bash
# Create initial migration
npx prisma migrate dev --name init

# Generate Prisma Client
npx prisma generate
```

### **Day 3: Environment & Configuration**

#### Environment Variables
```bash
# .env
NODE_ENV=development
DATABASE_URL=postgresql://postgres:password@localhost:5432/streaming_platform
JWT_SECRET=your-super-secret-key-min-32-chars-long
JWT_EXPIRATION=24h
CORS_ORIGIN=http://localhost:8080
BUNNY_STREAM_API_KEY=your_bunny_api_key
BUNNY_STREAM_LIBRARY_ID=your_library_id
BUNNY_STREAM_REGION=us
LOG_LEVEL=debug
REDIS_URL=redis://localhost:6379
```

#### Main Application Setup
```typescript
// src/main.ts
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import helmet from '@nestjs/helmet';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Security
  app.use(helmet());

  // CORS
  app.enableCors({
    origin: process.env.CORS_ORIGIN?.split(',') || ['http://localhost:8080'],
    credentials: true,
  });

  // Global pipes
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    })
  );

  // Global filters
  app.useGlobalFilters(new HttpExceptionFilter());

  // Swagger
  const config = new DocumentBuilder()
    .setTitle('Streaming Platform API')
    .setDescription('Professional streaming platform API')
    .setVersion('1.0.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  await app.listen(3000);
  console.log(`✅ Server running on http://localhost:3000`);
}

bootstrap();
```

### **Day 4-5: Seed Data & Testing**

#### Seed Script
```typescript
// prisma/seed.ts
import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  // Create genres
  const genres = await Promise.all([
    prisma.genre.create({ data: { name: 'Action', slug: 'action' } }),
    prisma.genre.create({ data: { name: 'Drama', slug: 'drama' } }),
    prisma.genre.create({ data: { name: 'Comedy', slug: 'comedy' } }),
    prisma.genre.create({ data: { name: 'Horror', slug: 'horror' } }),
    prisma.genre.create({ data: { name: 'Sci-Fi', slug: 'sci-fi' } }),
  ]);

  // Create test user
  const hashedPassword = await bcrypt.hash('password123', 10);
  const user = await prisma.user.create({
    data: {
      email: 'test@example.com',
      username: 'testuser',
      password: hashedPassword,
      firstName: 'Test',
      lastName: 'User',
      role: 'USER',
    },
  });

  // Create admin user
  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@example.com',
      username: 'admin',
      password: hashedPassword,
      firstName: 'Admin',
      lastName: 'User',
      role: 'ADMIN',
    },
  });

  // Create test movies
  const movies = await Promise.all([
    prisma.movie.create({
      data: {
        title: 'Action Adventure',
        description: 'An exciting action-packed adventure',
        posterUrl: 'https://via.placeholder.com/300x450',
        bannerUrl: 'https://via.placeholder.com/1920x1080',
        duration: 120,
        releaseDate: new Date('2024-01-15'),
        director: 'John Director',
        cast: ['Actor 1', 'Actor 2'],
        genre: { connect: [{ id: genres[0].id }] },
      },
    }),
    prisma.movie.create({
      data: {
        title: 'Drama Story',
        description: 'A touching drama story',
        posterUrl: 'https://via.placeholder.com/300x450',
        bannerUrl: 'https://via.placeholder.com/1920x1080',
        duration: 150,
        releaseDate: new Date('2024-02-20'),
        director: 'Jane Director',
        cast: ['Actor 3', 'Actor 4'],
        genre: { connect: [{ id: genres[1].id }] },
      },
    }),
  ]);

  console.log('✅ Seed data created successfully');
  console.log(`Created ${genres.length} genres`);
  console.log(`Created ${movies.length} movies`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
```

#### Run Seed
```bash
npx prisma db seed
```

### **Deliverables (End of Week 1)**
- ✅ PostgreSQL database created
- ✅ Prisma schema defined
- ✅ Migrations executed
- ✅ Seed data populated
- ✅ Environment variables configured
- ✅ Main application setup
- ✅ Swagger documentation initialized

---

## 🔌 WEEK 2: CORE MODULES

### **Day 1: Authentication Module**

#### Auth Service
```typescript
// src/auth/auth.service.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '@/prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto) {
    const hashedPassword = await bcrypt.hash(registerDto.password, 10);

    const user = await this.prisma.user.create({
      data: {
        email: registerDto.email,
        username: registerDto.username,
        password: hashedPassword,
        firstName: registerDto.firstName,
        lastName: registerDto.lastName,
      },
    });

    const access_token = this.jwtService.sign({ sub: user.id, email: user.email });

    return { access_token, user };
  }

  async login(loginDto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: loginDto.email },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(loginDto.password, user.password);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const access_token = this.jwtService.sign({ sub: user.id, email: user.email });

    return { access_token, user };
  }

  async validateUser(userId: string) {
    return this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        username: true,
        firstName: true,
        lastName: true,
        role: true,
        avatar: true,
      },
    });
  }

  async refreshToken(userId: string) {
    const user = await this.validateUser(userId);
    const access_token = this.jwtService.sign({ sub: user.id, email: user.email });
    return { access_token };
  }
}
```

#### Auth Controller
```typescript
// src/auth/auth.controller.ts
import { Controller, Post, Body, Get, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

@ApiTags('Auth')
@Controller('api/auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  @ApiOperation({ summary: 'Register a new user' })
  async register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  @Post('login')
  @ApiOperation({ summary: 'Login user' })
  async login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Get current user profile' })
  async getCurrentUser(@Request() req: any) {
    return this.authService.validateUser(req.user.sub);
  }

  @Post('refresh')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Refresh JWT token' })
  async refreshToken(@Request() req: any) {
    return this.authService.refreshToken(req.user.sub);
  }
}
```

### **Day 2: Movies & Series Modules**

#### Movies Service
```typescript
// src/movies/movies.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';

@Injectable()
export class MoviesService {
  constructor(private prisma: PrismaService) {}

  async create(createMovieDto: CreateMovieDto) {
    return this.prisma.movie.create({
      data: {
        ...createMovieDto,
        genre: {
          connect: createMovieDto.genreIds?.map(id => ({ id })) || [],
        },
      },
      include: { genre: true },
    });
  }

  async findAll(skip = 0, take = 20) {
    const [movies, total] = await Promise.all([
      this.prisma.movie.findMany({
        skip,
        take,
        include: { genre: true },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.movie.count(),
    ]);

    return { movies, total, skip, take };
  }

  async findById(id: string) {
    const movie = await this.prisma.movie.findUnique({
      where: { id },
      include: { genre: true },
    });

    if (!movie) {
      throw new NotFoundException('Movie not found');
    }

    return movie;
  }

  async getTrending(limit = 10) {
    return this.prisma.movie.findMany({
      where: { status: 'PUBLISHED' },
      orderBy: { views: 'desc' },
      take: limit,
      include: { genre: true },
    });
  }

  async getNewReleases(limit = 10) {
    return this.prisma.movie.findMany({
      where: { status: 'PUBLISHED' },
      orderBy: { releaseDate: 'desc' },
      take: limit,
      include: { genre: true },
    });
  }

  async searchMovies(query: string, skip = 0, take = 20) {
    const [movies, total] = await Promise.all([
      this.prisma.movie.findMany({
        where: {
          OR: [
            { title: { contains: query, mode: 'insensitive' } },
            { description: { contains: query, mode: 'insensitive' } },
            { director: { contains: query, mode: 'insensitive' } },
            { cast: { hasSome: [query] } },
          ],
        },
        skip,
        take,
        include: { genre: true },
      }),
      this.prisma.movie.count({
        where: {
          OR: [
            { title: { contains: query, mode: 'insensitive' } },
            { description: { contains: query, mode: 'insensitive' } },
          ],
        },
      }),
    ]);

    return { movies, total, skip, take };
  }

  async getByGenre(genreId: string, skip = 0, take = 20) {
    const [movies, total] = await Promise.all([
      this.prisma.movie.findMany({
        where: {
          genre: { some: { id: genreId } },
          status: 'PUBLISHED',
        },
        skip,
        take,
        include: { genre: true },
      }),
      this.prisma.movie.count({
        where: {
          genre: { some: { id: genreId } },
          status: 'PUBLISHED',
        },
      }),
    ]);

    return { movies, total, skip, take };
  }

  async update(id: string, updateMovieDto: UpdateMovieDto) {
    return this.prisma.movie.update({
      where: { id },
      data: {
        ...updateMovieDto,
        genre: updateMovieDto.genreIds
          ? { set: updateMovieDto.genreIds.map(id => ({ id })) }
          : undefined,
      },
      include: { genre: true },
    });
  }

  async delete(id: string) {
    return this.prisma.movie.delete({
      where: { id },
    });
  }
}
```

### **Day 3: Watchlist & Watch History**

#### Watchlist Service
```typescript
// src/watchlist/watchlist.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';

@Injectable()
export class WatchlistService {
  constructor(private prisma: PrismaService) {}

  async addToWatchlist(userId: string, movieId: string) {
    return this.prisma.watchlist.create({
      data: {
        userId,
        movieId,
      },
      include: { movie: { include: { genre: true } } },
    });
  }

  async removeFromWatchlist(userId: string, movieId: string) {
    return this.prisma.watchlist.delete({
      where: {
        userId_movieId_seriesId: {
          userId,
          movieId,
          seriesId: null,
        },
      },
    });
  }

  async getUserWatchlist(userId: string, skip = 0, take = 20) {
    const [watchlist, total] = await Promise.all([
      this.prisma.watchlist.findMany({
        where: { userId },
        skip,
        take,
        include: {
          movie: { include: { genre: true } },
          series: { include: { genre: true } },
        },
        orderBy: { addedAt: 'desc' },
      }),
      this.prisma.watchlist.count({ where: { userId } }),
    ]);

    return { watchlist, total, skip, take };
  }

  async isInWatchlist(userId: string, movieId: string) {
    const item = await this.prisma.watchlist.findUnique({
      where: {
        userId_movieId_seriesId: {
          userId,
          movieId,
          seriesId: null,
        },
      },
    });

    return !!item;
  }
}
```

### **Day 4: Ratings & Comments**

#### Ratings Service
```typescript
// src/ratings/ratings.service.ts
import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';

@Injectable()
export class RatingsService {
  constructor(private prisma: PrismaService) {}

  async rateMovie(userId: string, movieId: string, rating: number) {
    return this.prisma.rating.upsert({
      where: {
        userId_movieId: {
          userId,
          movieId,
        },
      },
      create: {
        userId,
        movieId,
        rating,
      },
      update: {
        rating,
      },
    });
  }

  async getMovieRatings(movieId: string) {
    const ratings = await this.prisma.rating.findMany({
      where: { movieId },
    });

    const average = ratings.length > 0
      ? ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length
      : 0;

    return {
      average: Math.round(average * 10) / 10,
      count: ratings.length,
      ratings,
    };
  }

  async getUserRating(userId: string, movieId: string) {
    return this.prisma.rating.findUnique({
      where: {
        userId_movieId: {
          userId,
          movieId,
        },
      },
    });
  }
}
```

### **Day 5: Testing & Validation**

#### DTOs with Validation
```typescript
// src/auth/dto/register.dto.ts
import { IsEmail, IsString, MinLength, MaxLength } from 'class-validator';

export class RegisterDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(3)
  @MaxLength(20)
  username: string;

  @IsString()
  @MinLength(8)
  password: string;

  @IsString()
  @MinLength(2)
  firstName?: string;

  @IsString()
  @MinLength(2)
  lastName?: string;
}

// src/movies/dto/create-movie.dto.ts
import { IsString, IsNumber, IsOptional, MinLength, MaxLength, Min, Max } from 'class-validator';

export class CreateMovieDto {
  @IsString()
  @MinLength(3)
  @MaxLength(255)
  title: string;

  @IsString()
  @MinLength(10)
  @MaxLength(5000)
  description: string;

  @IsNumber()
  @Min(1)
  @Max(1000)
  duration: number;

  @IsString()
  posterUrl: string;

  @IsString()
  bannerUrl: string;

  @IsOptional()
  @IsString()
  trailerUrl?: string;

  @IsString()
  director: string;

  @IsOptional()
  genreIds?: string[];
}
```

#### Integration Tests
```typescript
// test/auth.e2e-spec.ts
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';

describe('Auth (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  describe('POST /api/auth/register', () => {
    it('should register a new user', () => {
      return request(app.getHttpServer())
        .post('/api/auth/register')
        .send({
          email: 'test@example.com',
          username: 'testuser',
          password: 'password123',
        })
        .expect(201)
        .expect((res) => {
          expect(res.body).toHaveProperty('access_token');
          expect(res.body.user).toHaveProperty('id');
        });
    });
  });

  describe('POST /api/auth/login', () => {
    it('should login user', () => {
      return request(app.getHttpServer())
        .post('/api/auth/login')
        .send({
          email: 'test@example.com',
          password: 'password123',
        })
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveProperty('access_token');
        });
    });
  });

  afterAll(async () => {
    await app.close();
  });
});
```

### **Deliverables (End of Week 2)**
- ✅ Authentication module complete
- ✅ Movies & Series modules complete
- ✅ Watchlist & Watch History complete
- ✅ Ratings & Comments complete
- ✅ DTOs with validation
- ✅ Integration tests written
- ✅ All core endpoints tested

---

## 🚀 WEEK 3: ADVANCED FEATURES

### **Focus Areas**

#### 1. Streaming Module
- Video upload handling
- HLS URL generation
- Playback token generation
- Quality selection
- Subtitle management

#### 2. Recommendations Engine
- Personalized recommendations
- Trending algorithm
- Genre-based recommendations
- Similar content matching

#### 3. Analytics
- Dashboard statistics
- User growth tracking
- Watch time analytics
- Top performing content

#### 4. Admin Features
- Content management
- User management
- Analytics dashboard
- Ads management

#### 5. Notifications
- Real-time notifications
- Email notifications
- Notification preferences
- Unread count tracking

### **Deliverables (End of Week 3)**
- ✅ Streaming module complete
- ✅ Recommendations engine working
- ✅ Analytics endpoints functional
- ✅ Admin features complete
- ✅ Notifications system working
- ✅ All advanced features tested

---

## 🔒 WEEK 4: SECURITY & DEPLOYMENT

### **Focus Areas**

#### 1. Security Implementation
- Rate limiting
- Input validation
- CORS configuration
- Security headers
- Password hashing
- JWT token management

#### 2. Performance Optimization
- Database query optimization
- Redis caching
- Query result caching
- N+1 query prevention
- Connection pooling

#### 3. Monitoring & Logging
- Request logging
- Error logging
- Performance monitoring
- Health checks
- Sentry integration

#### 4. Docker & Deployment
- Dockerfile creation
- Docker Compose setup
- CI/CD pipeline
- Environment configuration
- Database migrations

### **Deliverables (End of Week 4)**
- ✅ Security hardened
- ✅ Performance optimized
- ✅ Monitoring configured
- ✅ Docker setup complete
- ✅ CI/CD pipeline working
- ✅ Production-ready

---

## 📚 API ENDPOINTS REFERENCE

### **Authentication**
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `POST /api/auth/refresh` - Refresh token

### **Movies**
- `GET /api/movies` - Get all movies
- `GET /api/movies/:id` - Get movie by ID
- `GET /api/movies/trending` - Get trending
- `GET /api/movies/new-releases` - Get new releases
- `GET /api/movies/search?q=query` - Search movies
- `GET /api/movies/genre/:genreId` - Get by genre
- `POST /api/movies` - Create movie (Admin)
- `PUT /api/movies/:id` - Update movie (Admin)
- `DELETE /api/movies/:id` - Delete movie (Admin)

### **Series**
- `GET /api/series` - Get all series
- `GET /api/series/:id` - Get series by ID
- `GET /api/series/trending` - Get trending series

### **Streaming**
- `POST /api/streaming/upload` - Upload video
- `GET /api/streaming/playback/:movieId` - Get playback info
- `GET /api/streaming/playback-url/:movieId` - Get playback URL
- `POST /api/streaming/record-playback` - Record playback
- `GET /api/streaming/transcoding-status/:movieId` - Check transcoding
- `GET /api/streaming/quality-options/:movieId` - Get quality options
- `DELETE /api/streaming/:movieId` - Delete stream
- `POST /api/streaming/verify-token` - Verify token

### **Watchlist**
- `POST /api/watchlist` - Add to watchlist
- `DELETE /api/watchlist/:movieId` - Remove from watchlist
- `GET /api/watchlist` - Get watchlist
- `GET /api/watchlist/check/:movieId` - Check if in watchlist

### **Watch History**
- `POST /api/watch-history` - Add to history
- `GET /api/watch-history` - Get history
- `GET /api/watch-history/continue-watching` - Get continue watching

### **Ratings**
- `POST /api/ratings` - Rate movie
- `GET /api/ratings/movie/:movieId` - Get movie ratings
- `GET /api/ratings/user/:movieId` - Get user rating

### **Comments**
- `POST /api/comments` - Create comment
- `GET /api/comments/movie/:movieId` - Get movie comments
- `DELETE /api/comments/:id` - Delete comment

### **Notifications**
- `GET /api/notifications` - Get notifications
- `GET /api/notifications/unread-count` - Get unread count
- `PUT /api/notifications/:id/read` - Mark as read
- `POST /api/notifications/mark-all-read` - Mark all as read

### **Admin**
- `POST /api/admin/movies` - Create movie
- `PUT /api/admin/movies/:id` - Update movie
- `POST /api/admin/movies/:id/publish` - Publish movie
- `POST /api/admin/movies/:id/unpublish` - Unpublish movie
- `DELETE /api/admin/movies/:id` - Delete movie
- `GET /api/admin/users` - Get all users
- `POST /api/admin/users/:id/ban` - Ban user
- `POST /api/admin/users/:id/unban` - Unban user
- `GET /api/admin/dashboard` - Dashboard stats
- `GET /api/admin/revenue` - Revenue stats
- `GET /api/admin/content` - Content stats
- `GET /api/admin/ads` - Get ads
- `POST /api/admin/ads` - Create ad
- `PUT /api/admin/ads/:id` - Update ad
- `DELETE /api/admin/ads/:id` - Delete ad

---

## 🧪 TESTING STRATEGY

### **Unit Tests**
- Service methods
- Utility functions
- Guards and pipes
- Decorators

### **Integration Tests**
- API endpoints
- Database operations
- Authentication flow
- Error handling

### **E2E Tests**
- Complete user workflows
- API integration
- Database transactions
- Error scenarios

---

**Last Updated:** June 5, 2024  
**Status:** Phase 1 - Foundation  
**Next Review:** End of Week 1
