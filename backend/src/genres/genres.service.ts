import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';

@Injectable()
export class GenresService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.genre.findMany();
  }

  async findById(id: string) {
    return this.prisma.genre.findUnique({
      where: { id },
    });
  }
}
