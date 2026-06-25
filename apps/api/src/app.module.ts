import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { StoreModule } from './store/store.module';
import { TournamentsModule } from './tournaments/tournaments.module';
import { BrandingModule } from './branding/branding.module';
import { GraphicsModule } from './graphics/graphics.module';
import { CaptionsModule } from './captions/captions.module';
import { ExportModule } from './export/export.module';
import { IntegrationModule } from './integration/integration.module';
import { HealthController } from './health.controller';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TournamentsModule,
    BrandingModule,
    GraphicsModule,
    CaptionsModule,
    ExportModule,
    IntegrationModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
