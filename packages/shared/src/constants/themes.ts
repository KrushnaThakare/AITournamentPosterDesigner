import type { BrandStyle } from '../types/brand';

export interface ThemePreset {
  id: BrandStyle;
  name: string;
  description: string;
  preview: string;
  category: 'premium' | 'modern' | 'classic' | 'gaming' | 'special';
  isPremium: boolean;
}

export const THEME_PRESETS: ThemePreset[] = [
  { id: 'premium_ipl', name: 'Premium IPL', description: 'Bold gradients, stadium lights, gold accents', preview: 'linear-gradient(135deg, #1a0533, #e91e8c)', category: 'premium', isPremium: true },
  { id: 'luxury_gold', name: 'Luxury Gold', description: 'Black & gold elegance with metallic shine', preview: 'linear-gradient(135deg, #0a0a0a, #d4af37)', category: 'premium', isPremium: true },
  { id: 'minimal', name: 'Minimal', description: 'Clean lines, whitespace, subtle typography', preview: 'linear-gradient(135deg, #f8f9fa, #e9ecef)', category: 'modern', isPremium: false },
  { id: 'neon', name: 'Neon', description: 'Electric colors, glow effects, cyber vibes', preview: 'linear-gradient(135deg, #0f0c29, #00f5ff)', category: 'gaming', isPremium: false },
  { id: 'royal', name: 'Royal', description: 'Deep purples, regal gold, ornate frames', preview: 'linear-gradient(135deg, #2d1b69, #7c3aed)', category: 'premium', isPremium: true },
  { id: 'dark', name: 'Dark', description: 'Moody darks with vibrant accent pops', preview: 'linear-gradient(135deg, #0d1117, #21262d)', category: 'modern', isPremium: false },
  { id: 'modern', name: 'Modern', description: 'Contemporary gradients, sharp geometry', preview: 'linear-gradient(135deg, #667eea, #764ba2)', category: 'modern', isPremium: false },
  { id: 'gaming', name: 'Gaming', description: 'Aggressive angles, HUD elements, energy', preview: 'linear-gradient(135deg, #1a1a2e, #e94560)', category: 'gaming', isPremium: false },
  { id: 'futuristic', name: 'Futuristic', description: 'Holographic effects, tech aesthetics', preview: 'linear-gradient(135deg, #0c0c1d, #00d4ff)', category: 'gaming', isPremium: true },
  { id: 'retro', name: 'Retro', description: 'Vintage sports poster nostalgia', preview: 'linear-gradient(135deg, #2c1810, #c9a227)', category: 'classic', isPremium: false },
  { id: 'surprise_me', name: 'Surprise Me', description: 'AI picks the perfect style for your tournament', preview: 'linear-gradient(135deg, #ff6b6b, #4ecdc4, #45b7d1)', category: 'special', isPremium: false },
];

export const MARKETPLACE_THEMES = [
  ...THEME_PRESETS,
  { id: 'psl' as BrandStyle, name: 'PSL Style', description: 'Pakistan Super League inspired', preview: 'linear-gradient(135deg, #006633, #ffcc00)', category: 'premium' as const, isPremium: true },
  { id: 'bbl' as BrandStyle, name: 'BBL Style', description: 'Big Bash League energy', preview: 'linear-gradient(135deg, #ff6600, #00ccff)', category: 'premium' as const, isPremium: true },
  { id: 'cyberpunk' as BrandStyle, name: 'Cyberpunk', description: 'Neon dystopia meets sports', preview: 'linear-gradient(135deg, #ff00ff, #00ffff)', category: 'gaming' as const, isPremium: true },
  { id: 'fire' as BrandStyle, name: 'Fire', description: 'Blazing orange and red intensity', preview: 'linear-gradient(135deg, #1a0000, #ff4500)', category: 'special' as const, isPremium: false },
  { id: 'ice' as BrandStyle, name: 'Ice', description: 'Cool blues and crystalline effects', preview: 'linear-gradient(135deg, #0a1628, #a8d8ea)', category: 'special' as const, isPremium: false },
  { id: 'galaxy' as BrandStyle, name: 'Galaxy', description: 'Cosmic purples and star fields', preview: 'linear-gradient(135deg, #0b0033, #6b21a8)', category: 'special' as const, isPremium: true },
  { id: 'metallic' as BrandStyle, name: 'Metallic', description: 'Chrome and brushed metal finishes', preview: 'linear-gradient(135deg, #434343, #c0c0c0)', category: 'premium' as const, isPremium: true },
  { id: 'classic' as BrandStyle, name: 'Classic', description: 'Timeless sports broadcast look', preview: 'linear-gradient(135deg, #1e3a5f, #ffffff)', category: 'classic' as const, isPremium: false },
  { id: 'corporate' as BrandStyle, name: 'Corporate', description: 'Professional business tournament style', preview: 'linear-gradient(135deg, #1a365d, #2b6cb0)', category: 'classic' as const, isPremium: false },
];
