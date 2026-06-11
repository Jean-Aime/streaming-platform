import { Module } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AdminService } from './admin.service';
import { AdminController } from './admin.controller';
import { PrismaModule } from '@/prisma/prisma.module';
import { StreamingModule } from '@/streaming/streaming.module';
import { SeriesModule } from '@/series/series.module';
import { RolesGuard } from '@/common/guards/roles.guard';

@Module({
  imports: [PrismaModule, StreamingModule, SeriesModule],
  controllers: [AdminController],
  providers: [AdminService, RolesGuard, Reflector],
  exports: [AdminService],
})
export class AdminModule {}
