import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { GenresService } from './genres.service';

@ApiTags('Genres')
@Controller('api/genres')
export class GenresController {
  constructor(private genresService: GenresService) {}

  @Get()
  @ApiOperation({ summary: 'Get all genres' })
  async findAll() {
    return this.genresService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get genre by ID' })
  async findById(@Param('id') id: string) {
    return this.genresService.findById(id);
  }
}
