import { Injectable, NotFoundException } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { StoreService } from '../store/store.service';
import type { Tournament, Team, Player, Match, Sponsor } from '@studio/shared';
import { CreateTournamentDto } from './dto/create-tournament.dto';

@Injectable()
export class TournamentsService {
  constructor(private readonly store: StoreService) {}

  create(dto: CreateTournamentDto): Tournament {
    return this.store.createTournament({
      name: dto.name,
      sport: (dto.sport || 'cricket') as Tournament['sport'],
      type: (dto.type || 'league') as Tournament['type'],
      venue: dto.venue,
      startDate: dto.startDate,
      liveAuctionId: dto.liveAuctionId,
    });
  }

  findAll(): Tournament[] {
    return this.store.listTournaments();
  }

  findOne(id: string): Tournament | null {
    const tournament = this.store.getTournament(id);
    if (!tournament) return null;
    const brandKit = tournament.brandKitId
      ? this.store.getBrandKit(tournament.brandKitId)
      : undefined;
    return { ...tournament, brandKit };
  }

  getTeams(tournamentId: string): Team[] {
    return this.store.getTeamsByTournament(tournamentId);
  }

  getPlayers(tournamentId: string): Player[] {
    return this.store.getPlayersByTournament(tournamentId);
  }

  getMatches(tournamentId: string): Match[] {
    return this.store.getMatchesByTournament(tournamentId);
  }

  getSponsors(tournamentId: string): Sponsor[] {
    return this.store.getSponsorsByTournament(tournamentId);
  }

  createSponsor(
    tournamentId: string,
    body: { name: string; logoUrl?: string; tier?: string; website?: string },
  ): Sponsor {
    const tournament = this.store.getTournament(tournamentId);
    if (!tournament) throw new NotFoundException('Tournament not found');
    return this.store.createSponsor({
      tournamentId,
      name: body.name,
      logoUrl: body.logoUrl || '',
      tier: (body.tier as Sponsor['tier']) || 'partner',
      website: body.website,
    });
  }

  seedDemoData(tournamentId: string): void {
    const teamA: Team = {
      id: uuidv4(),
      tournamentId,
      name: 'Mumbai Strikers',
      shortName: 'MS',
      logoUrl: '',
      primaryColor: '#004BA0',
      secondaryColor: '#D4AF37',
      ownerName: 'Rajesh Kumar',
      coachName: 'Coach Sharma',
      budget: 10000000,
      playersCount: 15,
    };
    const teamB: Team = {
      id: uuidv4(),
      tournamentId,
      name: 'Delhi Warriors',
      shortName: 'DW',
      logoUrl: '',
      primaryColor: '#CE1126',
      secondaryColor: '#00008B',
      ownerName: 'Priya Singh',
      coachName: 'Coach Verma',
      budget: 10000000,
      playersCount: 15,
    };
    this.store.saveTeam(teamA);
    this.store.saveTeam(teamB);

    const player: Player = {
      id: uuidv4(),
      tournamentId,
      teamId: teamA.id,
      name: 'Virat Kohli',
      role: 'Batsman',
      photoUrl: '',
      jerseyNumber: 18,
      stats: { runs: 450, wickets: 0, strikeRate: 145.5 },
      auctionPrice: 1500000,
      status: 'sold',
    };
    this.store.savePlayer(player);

    const match: Match = {
      id: uuidv4(),
      tournamentId,
      matchNumber: 1,
      teamAId: teamA.id,
      teamBId: teamB.id,
      teamAName: teamA.name,
      teamBName: teamB.name,
      venue: 'Wankhede Stadium',
      date: new Date().toISOString().split('T')[0],
      time: '19:30',
      status: 'scheduled',
    };
    this.store.saveMatch(match);

    const sponsor: Sponsor = {
      id: uuidv4(),
      tournamentId,
      name: 'SportsMax',
      logoUrl: '',
      tier: 'title',
    };
    this.store.saveSponsor(sponsor);
  }
}
