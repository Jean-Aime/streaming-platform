import { Module } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { MoviesService } from './movies.service';
import { MoviesController } from './movies.controller';
import { PrismaModule } from '@/prisma/prisma.module';
import { RolesGuard } from '@/common/guards/roles.guard';

@Module({
  imports: [PrismaModule],
  controllers: [MoviesController],
  providers: [MoviesService, RolesGuard, Reflector],
  exports: [MoviesService],
})
export class MoviesModule {}
