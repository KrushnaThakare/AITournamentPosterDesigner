export type BrandStyle =
  | 'premium_ipl'
  | 'luxury_gold'
  | 'minimal'
  | 'neon'
  | 'royal'
  | 'dark'
  | 'modern'
  | 'gaming'
  | 'futuristic'
  | 'retro'
  | 'surprise_me';

export type BrandPersonality =
  | 'professional'
  | 'energetic'
  | 'luxury'
  | 'playful'
  | 'corporate'
  | 'aggressive'
  | 'elegant';

export type Audience =
  | 'general'
  | 'youth'
  | 'corporate'
  | 'local_community'
  | 'professional';

export interface BrandColors {
  primary: string;
  secondary: string;
  accent: string[];
  background: string;
  surface: string;
  text: string;
  textMuted: string;
}

export interface BrandTypography {
  headingFont: string;
  bodyFont: string;
  accentFont: string;
  headingWeight: number;
  bodyWeight: number;
  letterSpacing: string;
}

export interface BrandEffects {
  glow: { color: string; intensity: number; blur: number };
  shadows: { color: string; offsetX: number; offsetY: number; blur: number }[];
  gradients: { type: 'linear' | 'radial'; colors: string[]; angle?: number }[];
  particles: boolean;
  smoke: boolean;
  lightRays: boolean;
  spotlights: boolean;
  goldEffects: boolean;
  silverEffects: boolean;
}

export interface BrandComponents {
  cardStyle: 'glass' | 'solid' | 'outlined' | 'gradient' | 'neon';
  buttonStyle: 'rounded' | 'sharp' | 'pill' | 'ghost';
  frameStyle: 'classic' | 'modern' | 'sport' | 'minimal' | 'ornate';
  borderStyle: 'solid' | 'gradient' | 'glow' | 'dashed' | 'none';
  overlayGraphics: string[];
  patternElements: string[];
}

export interface BrandRules {
  minContrast: number;
  logoPlacement: 'top-left' | 'top-center' | 'top-right' | 'watermark';
  sponsorPlacement: 'footer' | 'sidebar' | 'header' | 'corner';
  maxColorsPerPoster: number;
  useGradients: boolean;
  useEffects: boolean;
}

export interface BrandKit {
  id: string;
  tournamentId: string;
  name: string;
  style: BrandStyle;
  colors: BrandColors;
  typography: BrandTypography;
  effects: BrandEffects;
  components: BrandComponents;
  rules: BrandRules;
  backgroundStyle: string;
  posterStyle: string;
  createdAt: string;
  updatedAt: string;
}

export interface BrandKitInput {
  tournamentName: string;
  sport: string;
  tournamentType: string;
  themePreference?: string;
  audience: Audience;
  personality: BrandPersonality;
  primaryColor?: string;
  secondaryColor?: string;
  preferredStyle: BrandStyle;
  referencePosterUrl?: string;
}

export interface InspirationAnalysis {
  colorPalette: string[];
  composition: string;
  typographyStyle: string;
  visualHierarchy: string;
  lighting: string;
  graphicStyle: string;
  spacing: string;
  mood: string;
}
