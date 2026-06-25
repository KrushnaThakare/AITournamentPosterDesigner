import { Controller, Post, Get, Body } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { IntegrationService } from './integration.service';

@ApiTags('integration')
@Controller('integration')
export class IntegrationController {
  constructor(private readonly integrationService: IntegrationService) {}

  @Get('status')
  @ApiOperation({ summary: 'Get LiveAuction integration status' })
  status() {
    return this.integrationService.getIntegrationStatus();
  }

  @Post('import')
  @ApiOperation({ summary: 'Import tournament from LiveAuction platform' })
  import(@Body() body: { liveAuctionId: string }) {
    return this.integrationService.importFromLiveAuction(body.liveAuctionId);
  }
}
