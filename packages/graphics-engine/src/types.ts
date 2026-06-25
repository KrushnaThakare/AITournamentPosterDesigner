import type { BrandKit } from '@studio/shared';
import type { CanvasFormat, PosterModuleType } from '@studio/shared';

export interface RenderOptions {
  width: number;
  height: number;
  format: CanvasFormat;
  moduleType: PosterModuleType;
  brandKit: BrandKit;
  data: Record<string, unknown>;
  quality?: number;
}

export interface RenderResult {
  dataUrl: string;
  width: number;
  height: number;
  format: string;
}

export interface LayoutElement {
  type: 'background' | 'text' | 'image' | 'shape' | 'gradient' | 'effect';
  props: Record<string, unknown>;
  dataBinding?: string;
  zIndex: number;
}

export interface PosterLayout {
  moduleType: PosterModuleType;
  elements: LayoutElement[];
}
