import type { CanvasDimensions, CanvasFormat } from '../types/poster';

export const CANVAS_FORMATS: Record<CanvasFormat, CanvasDimensions> = {
  instagram_story: { width: 1080, height: 1920, label: 'Instagram Story', aspectRatio: '9:16' },
  instagram_feed: { width: 1080, height: 1080, label: 'Instagram Feed', aspectRatio: '1:1' },
  facebook: { width: 1200, height: 630, label: 'Facebook', aspectRatio: '1.91:1' },
  whatsapp_status: { width: 1080, height: 1920, label: 'WhatsApp Status', aspectRatio: '9:16' },
  youtube_thumbnail: { width: 1280, height: 720, label: 'YouTube Thumbnail', aspectRatio: '16:9' },
  twitter: { width: 1200, height: 675, label: 'Twitter/X', aspectRatio: '16:9' },
  linkedin: { width: 1200, height: 627, label: 'LinkedIn', aspectRatio: '1.91:1' },
  square: { width: 1080, height: 1080, label: 'Square', aspectRatio: '1:1' },
  landscape: { width: 1920, height: 1080, label: 'Landscape', aspectRatio: '16:9' },
  portrait: { width: 1080, height: 1350, label: 'Portrait', aspectRatio: '4:5' },
  print_a4: { width: 2480, height: 3508, label: 'A4 Print', aspectRatio: 'A4' },
};

export const EXPORT_FORMATS = ['png', 'jpeg', 'pdf', 'svg', 'webp'] as const;
