import { Controller, Post, Body, NotFoundException } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ExportService } from './export.service';

@ApiTags('export')
@Controller('export')
export class ExportController {
  constructor(private readonly exportService: ExportService) {}

  @Post()
  @ApiOperation({ summary: 'Export poster in specified format' })
  async export(@Body() body: { posterId: string; format: string; quality: string }) {
    try {
      return await this.exportService.export({
        posterId: body.posterId,
        format: body.format as 'png',
        quality: body.quality as 'standard',
      });
    } catch {
      throw new NotFoundException('Export failed');
    }
  }
}
