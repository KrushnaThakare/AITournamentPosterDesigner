import type { Sport, TournamentType } from './sport';
import type { BrandKit } from './brand';

export interface Tournament {
  id: string;
  name: string;
  sport: Sport;
  type: TournamentType;
  logoUrl?: string;
  venue?: string;
  startDate?: string;
  endDate?: string;
  brandKitId?: string;
  brandKit?: BrandKit;
  liveAuctionId?: string;
  status: 'draft' | 'active' | 'completed' | 'archived';
  createdAt: string;
  updatedAt: string;
}

export interface Team {
  id: string;
  tournamentId: string;
  name: string;
  shortName?: string;
  logoUrl?: string;
  primaryColor?: string;
  secondaryColor?: string;
  captainId?: string;
  ownerName?: string;
  coachName?: string;
  budget?: number;
  playersCount?: number;
}

export interface Player {
  id: string;
  tournamentId: string;
  teamId?: string;
  name: string;
  role?: string;
  photoUrl?: string;
  processedPhotoUrl?: string;
  jerseyNumber?: number;
  stats?: Record<string, number | string>;
  auctionPrice?: number;
  status?: 'available' | 'sold' | 'unsold' | 'retained';
}

export interface Match {
  id: string;
  tournamentId: string;
  matchNumber: number;
  teamAId: string;
  teamBId: string;
  teamAName?: string;
  teamBName?: string;
  venue?: string;
  date: string;
  time?: string;
  status: 'scheduled' | 'live' | 'completed' | 'cancelled';
  result?: MatchResult;
}

export interface MatchResult {
  winnerId?: string;
  winnerName?: string;
  teamAScore?: string;
  teamBScore?: string;
  playerOfMatchId?: string;
  playerOfMatchName?: string;
  summary?: string;
}

export interface Sponsor {
  id: string;
  tournamentId: string;
  name: string;
  logoUrl: string;
  tier: 'title' | 'gold' | 'silver' | 'bronze' | 'partner';
  website?: string;
}

export interface TournamentData {
  tournament: Tournament;
  teams: Team[];
  players: Player[];
  matches: Match[];
  sponsors: Sponsor[];
}
