import { Module } from '@nestjs/common';
import { StoreModule } from '../store/store.module';
import { BrandingModule } from '../branding/branding.module';
import { GraphicsController } from './graphics.controller';
import { GraphicsService } from './graphics.service';

@Module({
  imports: [StoreModule, BrandingModule],
  controllers: [GraphicsController],
  providers: [GraphicsService],
  exports: [GraphicsService],
})
export class GraphicsModule {}
