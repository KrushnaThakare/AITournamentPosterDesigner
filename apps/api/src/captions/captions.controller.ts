import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { CaptionsService } from './captions.service';

@ApiTags('captions')
@Controller('captions')
export class CaptionsController {
  constructor(private readonly captionsService: CaptionsService) {}

  @Post('generate')
  @ApiOperation({ summary: 'Generate social media captions for a poster' })
  generate(@Body() body: { posterId: string; moduleType: string; data: Record<string, unknown> }) {
    return this.captionsService.generate({
      posterId: body.posterId,
      moduleType: body.moduleType,
      data: body.data,
    });
  }
}
