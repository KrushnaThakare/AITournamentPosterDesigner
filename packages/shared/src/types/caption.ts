export type CaptionPlatform =
  | 'instagram'
  | 'facebook'
  | 'whatsapp'
  | 'twitter'
  | 'linkedin';

export type CaptionTone =
  | 'short'
  | 'long'
  | 'professional'
  | 'exciting';

export type CaptionLanguage = 'english' | 'hindi' | 'marathi';

export interface GeneratedCaptions {
  instagram: string;
  facebook: string;
  whatsapp: string;
  twitter: string;
  linkedin: string;
  hashtags: string[];
  emojis: string;
  short: string;
  long: string;
  professional: string;
  exciting: string;
  hindi?: string;
  marathi?: string;
  english: string;
}

export interface CaptionRequest {
  posterId: string;
  moduleType: string;
  data: Record<string, unknown>;
  languages?: CaptionLanguage[];
  tones?: CaptionTone[];
}
