import { Controller, Post, Get, Body, Param, NotFoundException } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { POSTER_MODULES } from '@studio/shared';
import { GraphicsService } from './graphics.service';
import { GeneratePosterDto } from './dto/generate-poster.dto';
import { BulkGenerateDto } from './dto/bulk-generate.dto';

@ApiTags('graphics')
@Controller('graphics')
export class GraphicsController {
  constructor(private readonly graphicsService: GraphicsService) {}

  @Get('modules')
  @ApiOperation({ summary: 'List all poster module types' })
  getModules() {
    return POSTER_MODULES;
  }

  @Post('generate')
  @ApiOperation({ summary: 'Generate a single poster' })
  async generate(@Body() dto: GeneratePosterDto) {
    return this.graphicsService.generatePoster(dto);
  }

  @Post('bulk-generate')
  @ApiOperation({ summary: 'Bulk generate media kit' })
  async bulkGenerate(@Body() dto: BulkGenerateDto) {
    return this.graphicsService.bulkGenerate(dto);
  }

  @Get('tournament/:tournamentId')
  getByTournament(@Param('tournamentId') tournamentId: string) {
    return this.graphicsService.getPosters(tournamentId);
  }

  @Get('poster/:id')
  getPoster(@Param('id') id: string) {
    const poster = this.graphicsService.getPoster(id);
    if (!poster) throw new NotFoundException('Poster not found');
    return poster;
  }
}
