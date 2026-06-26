import type { BrandKit } from '@studio/shared';
import type { CanvasFormat, PosterModuleType } from '@studio/shared';
import { createPosterLayout } from './layouts';
import { resolveDataBindings, getNestedValue } from './data-binding';
import { resolveImagesFromData } from './image-resolver';
import type { RenderOptions, RenderResult, LayoutElement } from './types';

function resolvePosition(
  value: string | number,
  dimension: number,
  elementSize = 0,
): number {
  if (typeof value === 'number') return value;
  if (value === 'center') return (dimension - elementSize) / 2;
  if (value.endsWith('%')) {
    return (parseFloat(value) / 100) * dimension - elementSize / 2;
  }
  if (value.startsWith('bottom-')) {
    return dimension - parseInt(value.replace('bottom-', ''), 10) - elementSize;
  }
  return parseFloat(value) || 0;
}

function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildGradientDef(
  id: string,
  fill: { type?: string; colors?: string[]; angle?: number },
): string {
  if (!fill.colors?.length) return '';
  if (fill.type === 'radial') {
    const stops = fill.colors
      .map((c, i) => `<stop offset="${i / (fill.colors!.length - 1)}" stop-color="${c}"/>`)
      .join('');
    return `<radialGradient id="${id}" cx="50%" cy="50%" r="70%">${stops}</radialGradient>`;
  }
  const angle = fill.angle || 135;
  const rad = (angle * Math.PI) / 180;
  const x1 = 50 - Math.cos(rad) * 50;
  const y1 = 50 - Math.sin(rad) * 50;
  const x2 = 50 + Math.cos(rad) * 50;
  const y2 = 50 + Math.sin(rad) * 50;
  const stops = fill.colors
    .map((c, i) => `<stop offset="${i / (fill.colors!.length - 1)}" stop-color="${c}"/>`)
    .join('');
  return `<linearGradient id="${id}" x1="${x1}%" y1="${y1}%" x2="${x2}%" y2="${y2}%">${stops}</linearGradient>`;
}

function renderBackgroundSvg(
  width: number,
  height: number,
  props: Record<string, unknown>,
  brandKit: BrandKit,
  gradId: string,
): string {
  const fill = props.fill as { type?: string; colors?: string[]; angle?: number } | string;
  let fillAttr: string;
  let defs = '';

  if (typeof fill === 'object' && fill.colors) {
    defs = buildGradientDef(gradId, fill);
    fillAttr = `url(#${gradId})`;
  } else {
    fillAttr = typeof fill === 'string' ? fill : brandKit.colors.background;
  }

  let svg = defs ? `<defs>${defs}</defs>` : '';
  svg += `<rect width="${width}" height="${height}" fill="${fillAttr}"/>`;

  const effects = props.effects as Record<string, boolean> | undefined;
  if (effects?.lightRays) {
    for (let i = 0; i < 5; i++) {
      const x = (width / 6) * (i + 1);
      svg += `<rect x="${x - 20}" y="0" width="80" height="${height}" fill="${brandKit.colors.secondary}" opacity="0.08"/>`;
    }
  }

  if (effects?.particles) {
    for (let i = 0; i < 25; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const r = Math.random() * 3 + 1;
      const color = brandKit.colors.accent[i % brandKit.colors.accent.length];
      svg += `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" opacity="${0.2 + Math.random() * 0.5}"/>`;
    }
  }

  return svg;
}

function renderTextSvg(
  width: number,
  height: number,
  element: LayoutElement,
  data: Record<string, unknown>,
  brandKit: BrandKit,
): string {
  const props = element.props;
  let text = String(props.text || '');
  if (element.dataBinding) {
    const bound = getNestedValue(data, element.dataBinding);
    if (bound) text = String(bound);
  }
  text = resolveDataBindings(text, data);
  if (!text) return '';

  const fontSize = Number(props.fontSize) || 24;
  const fontFamily = String(props.fontFamily || brandKit.typography.headingFont);
  const fontWeight = props.fontWeight || brandKit.typography.headingWeight;
  const fill = String(props.fill || brandKit.colors.text);
  const textAlign = String(props.textAlign || 'center');
  const approxWidth = text.length * fontSize * 0.55;
  const x = resolvePosition(String(props.x || 'center'), width, approxWidth);
  const y = resolvePosition(String(props.y || 0), height);
  const anchor = textAlign === 'center' ? 'middle' : textAlign === 'right' ? 'end' : 'start';
  const textX = textAlign === 'center' ? x + approxWidth / 2 : x;

  const glow = props.glow as { color: string; blur: number } | undefined;
  const filter = glow
    ? `filter="url(#glow)"`
    : '';

  return `<text x="${textX}" y="${y}" font-family="${fontFamily}, sans-serif" font-size="${fontSize}" font-weight="${fontWeight}" fill="${fill}" text-anchor="${anchor}" ${filter}>${escapeXml(text)}</text>`;
}

function renderShapeSvg(
  width: number,
  height: number,
  element: LayoutElement,
  brandKit: BrandKit,
): string {
  const props = element.props;
  const w = Number(props.width) || 100;
  const h = Number(props.height) || 100;
  const x = resolvePosition(String(props.x || 0), width, w);
  const y = resolvePosition(String(props.y || 0), height, h);
  const fill = String(props.fill || brandKit.colors.secondary);
  const rx = Number(props.rx) || 0;

  if (rx > 0) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`;
  }
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
}

function renderImagePlaceholderSvg(
  width: number,
  height: number,
  element: LayoutElement,
  data: Record<string, unknown>,
  brandKit: BrandKit,
  resolvedImages: Record<string, string>,
): string {
  const props = element.props;
  const w = Number(props.width) || 100;
  const h = Number(props.height) || 100;
  const x = resolvePosition(String(props.x || 'center'), width, w);
  const y = resolvePosition(String(props.y || 0), height, h);
  const shape = String(props.shape || 'rect');
  const label = element.dataBinding
    ? String(getNestedValue(data, element.dataBinding) || 'Photo')
    : 'Image';

  const imageDataUri = element.dataBinding ? resolvedImages[element.dataBinding] : undefined;

  if (imageDataUri) {
    const clipId = `clip-${x}-${y}`;
    if (shape === 'circle') {
      return `<defs><clipPath id="${clipId}"><circle cx="${x + w / 2}" cy="${y + h / 2}" r="${w / 2}"/></clipPath></defs><image href="${imageDataUri}" x="${x}" y="${y}" width="${w}" height="${h}" clip-path="url(#${clipId})" preserveAspectRatio="xMidYMid slice"/>`;
    }
    if (shape === 'rounded') {
      return `<defs><clipPath id="${clipId}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16"/></clipPath></defs><image href="${imageDataUri}" x="${x}" y="${y}" width="${w}" height="${h}" clip-path="url(#${clipId})" preserveAspectRatio="xMidYMid slice"/>`;
    }
    return `<image href="${imageDataUri}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/>`;
  }

  const gradId = `img-grad-${x}-${y}`;
  const defs = `<defs><linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${brandKit.colors.primary}"/><stop offset="100%" stop-color="${brandKit.colors.secondary}"/></linearGradient></defs>`;

  let clip = '';
  if (shape === 'circle') {
    clip = `clip-path="circle(${w / 2}px at ${x + w / 2}px ${y + h / 2}px)"`;
  } else if (shape === 'rounded') {
    return `${defs}<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="url(#${gradId})"/><text x="${x + w / 2}" y="${y + h / 2}" text-anchor="middle" dominant-baseline="middle" fill="rgba(255,255,255,0.5)" font-size="14">${escapeXml(String(label).slice(0, 20))}</text>`;
  }

  return `${defs}<g ${clip}><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${gradId})"/><text x="${x + w / 2}" y="${y + h / 2}" text-anchor="middle" dominant-baseline="middle" fill="rgba(255,255,255,0.5)" font-size="14">${escapeXml(String(label).slice(0, 20))}</text></g>`;
}

export class PosterRenderer {
  async render(options: RenderOptions): Promise<RenderResult> {
    const { width, height, brandKit, data, moduleType } = options;
    const layout = createPosterLayout(moduleType, brandKit);
    const sorted = [...layout.elements].sort((a, b) => a.zIndex - b.zIndex);
    const gradId = 'bg-grad';
    const resolvedImages = await resolveImagesFromData(data);

    let body = '';
    for (const element of sorted) {
      switch (element.type) {
        case 'background':
          body += renderBackgroundSvg(width, height, element.props, brandKit, gradId);
          break;
        case 'text':
          body += renderTextSvg(width, height, element, data, brandKit);
          break;
        case 'shape':
          body += renderShapeSvg(width, height, element, brandKit);
          break;
        case 'image':
          body += renderImagePlaceholderSvg(width, height, element, data, brandKit, resolvedImages);
          break;
      }
    }

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${body}</svg>`;
    const dataUrl = `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;

    return {
      dataUrl,
      width,
      height,
      format: 'svg',
    };
  }
}
