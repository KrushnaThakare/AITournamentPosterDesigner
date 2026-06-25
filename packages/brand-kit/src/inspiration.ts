import type { InspirationAnalysis } from '@studio/shared';

const MOOD_PALETTES: Record<string, string[]> = {
  energetic: ['#ff6b35', '#f7c948', '#e91e8c', '#1a0533'],
  calm: ['#2d6a4f', '#40916c', '#95d5b2', '#d8f3dc'],
  dramatic: ['#0a0a0a', '#d4af37', '#8b0000', '#1a1a2e'],
  playful: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24'],
  professional: ['#1a365d', '#2b6cb0', '#4299e1', '#ebf8ff'],
  luxury: ['#0a0a0a', '#d4af37', '#c9a227', '#2c2c2c'],
};

export function analyzeInspiration(
  imageUrl: string,
  mood?: string,
): InspirationAnalysis {
  const palette = MOOD_PALETTES[mood || 'energetic'] || MOOD_PALETTES.energetic;

  return {
    colorPalette: palette,
    composition: 'Center-weighted hero with asymmetric accent elements',
    typographyStyle: 'Bold condensed headings with clean sans-serif body',
    visualHierarchy: 'Player/team focal point with supporting stats below',
    lighting: 'Dramatic rim lighting with stadium spotlight from above',
    graphicStyle: 'Semi-realistic with graphic overlay elements',
    spacing: 'Generous padding with tight stat groupings',
    mood: mood || 'energetic',
  };
}

export function generateInspiredBrandOverrides(
  analysis: InspirationAnalysis,
): { primaryColor: string; secondaryColor: string; preferredStyle: 'modern' | 'premium_ipl' | 'dark' } {
  return {
    primaryColor: analysis.colorPalette[0],
    secondaryColor: analysis.colorPalette[1],
    preferredStyle: analysis.mood === 'luxury' ? 'premium_ipl' : analysis.mood === 'dramatic' ? 'dark' : 'modern',
  };
}
