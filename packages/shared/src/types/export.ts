export type ExportFormat = 'png' | 'jpeg' | 'pdf' | 'svg' | 'webp';

export type ExportQuality = 'standard' | 'hd' | '4k';

export interface ExportRequest {
  posterId: string;
  format: ExportFormat;
  quality: ExportQuality;
  formatPreset?: string;
}

export interface ExportResult {
  url: string;
  format: ExportFormat;
  quality: ExportQuality;
  width: number;
  height: number;
  fileSize: number;
}

export const EXPORT_QUALITY_SCALE: Record<ExportQuality, number> = {
  standard: 1,
  hd: 2,
  '4k': 4,
};
