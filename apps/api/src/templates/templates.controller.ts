import { Controller, Get, Post, Delete, Body, Param, NotFoundException } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { TemplatesService } from './templates.service';

@ApiTags('templates')
@Controller('templates')
export class TemplatesController {
  constructor(private readonly templatesService: TemplatesService) {}

  @Post()
  @ApiOperation({ summary: 'Save a custom template' })
  create(@Body() body: {
    tournamentId: string;
    name: string;
    imageUrl: string;
    description?: string;
    moduleType?: string;
    format?: string;
  }) {
    return this.templatesService.create(body);
  }

  @Get('tournament/:tournamentId')
  @ApiOperation({ summary: 'List custom templates for tournament' })
  list(@Param('tournamentId') tournamentId: string) {
    return this.templatesService.listByTournament(tournamentId);
  }

  @Get(':id')
  get(@Param('id') id: string) {
    const template = this.templatesService.get(id);
    if (!template) throw new NotFoundException('Template not found');
    return template;
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    this.templatesService.delete(id);
    return { deleted: true };
  }
}
