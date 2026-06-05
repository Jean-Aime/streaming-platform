import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { StreamingService } from './streaming.service';
import { StreamingController } from './streaming.controller';
import { BunnyStreamService } from './bunny-stream.service';
import { PrismaModule } from '@/prisma/prisma.module';

@Module({
  imports: [PrismaModule, ConfigModule],
  controllers: [StreamingController],
  providers: [StreamingService, BunnyStreamService],
  exports: [StreamingService, BunnyStreamService],
})
export class StreamingModule {}
