export type PosterModuleType =
  | 'squad'
  | 'captain'
  | 'owner'
  | 'coach'
  | 'auction'
  | 'player_sold'
  | 'player_retained'
  | 'player_unsold'
  | 'team_reveal'
  | 'fixture'
  | 'todays_match'
  | 'tomorrow_match'
  | 'live_match'
  | 'match_result'
  | 'player_of_match'
  | 'player_of_series'
  | 'orange_cap'
  | 'purple_cap'
  | 'best_batter'
  | 'best_bowler'
  | 'highest_strike_rate'
  | 'highest_wickets'
  | 'fair_play'
  | 'champion'
  | 'runner_up'
  | 'thank_you'
  | 'sponsor'
  | 'countdown'
  | 'opening_ceremony'
  | 'closing_ceremony'
  | 'points_table'
  | 'auction_highlights'
  | 'social_quote'
  | 'team_stats'
  | 'player_stats'
  | 'achievement';

export type CanvasFormat =
  | 'instagram_story'
  | 'instagram_feed'
  | 'facebook'
  | 'whatsapp_status'
  | 'youtube_thumbnail'
  | 'twitter'
  | 'linkedin'
  | 'square'
  | 'landscape'
  | 'portrait'
  | 'print_a4';

export interface CanvasDimensions {
  width: number;
  height: number;
  label: string;
  aspectRatio: string;
}

export interface PosterTemplate {
  id: string;
  moduleType: PosterModuleType;
  name: string;
  description: string;
  sport: string;
  format: CanvasFormat;
  thumbnailUrl?: string;
  isPremium: boolean;
  isCustom: boolean;
  layers: CanvasLayer[];
}

export interface CanvasLayer {
  id: string;
  type: 'text' | 'image' | 'shape' | 'group' | 'background';
  name: string;
  x: number;
  y: number;
  width?: number;
  height?: number;
  rotation?: number;
  opacity?: number;
  locked?: boolean;
  visible?: boolean;
  zIndex: number;
  dataBinding?: string;
  props: Record<string, unknown>;
}

export interface GeneratedPoster {
  id: string;
  tournamentId: string;
  templateId: string;
  moduleType: PosterModuleType;
  format: CanvasFormat;
  imageUrl: string;
  thumbnailUrl?: string;
  dataSnapshot: Record<string, unknown>;
  captions?: Record<string, string>;
  createdAt: string;
}

export interface BulkGenerationRequest {
  tournamentId: string;
  modules: PosterModuleType[];
  formats: CanvasFormat[];
  includeCaptions: boolean;
}

export interface BulkGenerationResult {
  jobId: string;
  status: 'queued' | 'processing' | 'completed' | 'failed';
  total: number;
  completed: number;
  posters: GeneratedPoster[];
  errors?: string[];
}
