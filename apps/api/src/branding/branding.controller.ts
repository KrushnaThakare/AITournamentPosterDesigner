import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { BrandingService } from './branding.service';
import { GenerateBrandKitDto } from './dto/generate-brand-kit.dto';

@ApiTags('branding')
@Controller('branding')
export class BrandingController {
  constructor(private readonly brandingService: BrandingService) {}

  @Post('generate')
  @ApiOperation({ summary: 'Generate AI brand kit for tournament' })
  generate(@Body() dto: GenerateBrandKitDto) {
    return this.brandingService.generate(dto);
  }

  @Get('tournament/:tournamentId')
  @ApiOperation({ summary: 'Get brand kit for tournament' })
  getByTournament(@Param('tournamentId') tournamentId: string) {
    return this.brandingService.getBrandKit(tournamentId);
  }

  @Post('analyze-inspiration')
  @ApiOperation({ summary: 'Analyze reference poster for inspiration' })
  analyze(@Body() body: { imageUrl: string }) {
    return this.brandingService.analyzeInspiration(body.imageUrl);
  }
}
