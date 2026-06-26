import { Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import type {
  Tournament,
  Team,
  Player,
  Match,
  Sponsor,
  BrandKit,
  GeneratedPoster,
} from '@studio/shared';

export interface StoredTemplate {
  id: string;
  tournamentId: string;
  name: string;
  description?: string;
  imageUrl: string;
  moduleType?: string;
  format?: string;
  isCustom: boolean;
  createdAt: string;
}

@Injectable()
export class StoreService {
  private tournaments = new Map<string, Tournament & { userId: string }>();
  private teams = new Map<string, Team>();
  private players = new Map<string, Player>();
  private matches = new Map<string, Match>();
  private sponsors = new Map<string, Sponsor>();
  private brandKits = new Map<string, BrandKit>();
  private posters = new Map<string, GeneratedPoster>();
  private templates = new Map<string, StoredTemplate>();

  createTournament(data: Partial<Tournament>, userId = 'demo-user'): Tournament {
    const id = uuidv4();
    const now = new Date().toISOString();
    const tournament: Tournament & { userId: string } = {
      id,
      name: data.name || 'Untitled Tournament',
      sport: data.sport || 'cricket',
      type: data.type || 'league',
      logoUrl: data.logoUrl,
      venue: data.venue,
      startDate: data.startDate,
      endDate: data.endDate,
      liveAuctionId: data.liveAuctionId,
      status: data.status || 'draft',
      brandKitId: data.brandKitId,
      createdAt: now,
      updatedAt: now,
      userId,
    };
    this.tournaments.set(id, tournament);
    return tournament;
  }

  getTournament(id: string): (Tournament & { userId: string }) | undefined {
    return this.tournaments.get(id);
  }

  listTournaments(userId = 'demo-user'): Tournament[] {
    return Array.from(this.tournaments.values()).filter((t) => t.userId === userId);
  }

  updateTournament(id: string, data: Partial<Tournament>): Tournament | undefined {
    const existing = this.tournaments.get(id);
    if (!existing) return undefined;
    const updated = { ...existing, ...data, updatedAt: new Date().toISOString() };
    this.tournaments.set(id, updated);
    return updated;
  }

  saveBrandKit(kit: BrandKit): BrandKit {
    this.brandKits.set(kit.id, kit);
    const tournament = this.tournaments.get(kit.tournamentId);
    if (tournament) {
      tournament.brandKitId = kit.id;
      tournament.brandKit = kit;
      this.tournaments.set(kit.tournamentId, tournament);
    }
    return kit;
  }

  getBrandKit(id: string): BrandKit | undefined {
    return this.brandKits.get(id);
  }

  saveTeam(team: Team): Team {
    this.teams.set(team.id, team);
    return team;
  }

  getTeamsByTournament(tournamentId: string): Team[] {
    return Array.from(this.teams.values()).filter((t) => t.tournamentId === tournamentId);
  }

  getTeam(id: string): Team | undefined {
    return this.teams.get(id);
  }

  updateTeam(id: string, data: Partial<Team>): Team | undefined {
    const existing = this.teams.get(id);
    if (!existing) return undefined;
    const updated = { ...existing, ...data };
    this.teams.set(id, updated);
    return updated;
  }

  savePlayer(player: Player): Player {
    this.players.set(player.id, player);
    return player;
  }

  getPlayersByTournament(tournamentId: string): Player[] {
    return Array.from(this.players.values()).filter((p) => p.tournamentId === tournamentId);
  }

  getPlayer(id: string): Player | undefined {
    return this.players.get(id);
  }

  updatePlayer(id: string, data: Partial<Player>): Player | undefined {
    const existing = this.players.get(id);
    if (!existing) return undefined;
    const updated = { ...existing, ...data };
    this.players.set(id, updated);
    return updated;
  }

  saveMatch(match: Match): Match {
    this.matches.set(match.id, match);
    return match;
  }

  getMatchesByTournament(tournamentId: string): Match[] {
    return Array.from(this.matches.values()).filter((m) => m.tournamentId === tournamentId);
  }

  saveSponsor(sponsor: Sponsor): Sponsor {
    this.sponsors.set(sponsor.id, sponsor);
    return sponsor;
  }

  getSponsorsByTournament(tournamentId: string): Sponsor[] {
    return Array.from(this.sponsors.values()).filter((s) => s.tournamentId === tournamentId);
  }

  getSponsor(id: string): Sponsor | undefined {
    return this.sponsors.get(id);
  }

  createSponsor(data: Omit<Sponsor, 'id'>): Sponsor {
    const sponsor: Sponsor = { ...data, id: uuidv4() };
    this.sponsors.set(sponsor.id, sponsor);
    return sponsor;
  }

  savePoster(poster: GeneratedPoster): GeneratedPoster {
    this.posters.set(poster.id, poster);
    return poster;
  }

  getPostersByTournament(tournamentId: string): GeneratedPoster[] {
    return Array.from(this.posters.values()).filter((p) => p.tournamentId === tournamentId);
  }

  getPoster(id: string): GeneratedPoster | undefined {
    return this.posters.get(id);
  }

  saveTemplate(template: StoredTemplate): StoredTemplate {
    this.templates.set(template.id, template);
    return template;
  }

  getTemplate(id: string): StoredTemplate | undefined {
    return this.templates.get(id);
  }

  getTemplatesByTournament(tournamentId: string): StoredTemplate[] {
    return Array.from(this.templates.values()).filter((t) => t.tournamentId === tournamentId);
  }

  deleteTemplate(id: string): void {
    this.templates.delete(id);
  }
}
