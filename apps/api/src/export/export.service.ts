import { Injectable, NotFoundException } from '@nestjs/common';
import { EXPORT_QUALITY_SCALE } from '@studio/shared';
import type { ExportRequest, ExportResult } from '@studio/shared';
import { StoreService } from '../store/store.service';

@Injectable()
export class ExportService {
  constructor(private readonly store: StoreService) {}

  async export(request: ExportRequest): Promise<ExportResult> {
    const poster = this.store.getPoster(request.posterId);
    if (!poster) throw new NotFoundException('Poster not found');

    const scale = EXPORT_QUALITY_SCALE[request.quality] || 1;
    const baseWidth = 1080;
    const baseHeight = 1080;

    return {
      url: poster.imageUrl,
      format: request.format,
      quality: request.quality,
      width: baseWidth * scale,
      height: baseHeight * scale,
      fileSize: Math.round(poster.imageUrl.length * 0.75),
    };
  }
}
