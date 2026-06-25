import { Module } from '@nestjs/common';
import { StoreModule } from '../store/store.module';
import { ExportController } from './export.controller';
import { ExportService } from './export.service';

@Module({
  imports: [StoreModule],
  controllers: [ExportController],
  providers: [ExportService],
})
export class ExportModule {}
