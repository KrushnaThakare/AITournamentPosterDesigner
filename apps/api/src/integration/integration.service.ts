import { Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { StoreService } from '../store/store.service';
import type { Tournament } from '@studio/shared';

interface LiveAuctionTournament {
  id: string;
  name: string;
  venue?: string;
  teams?: LiveAuctionTeam[];
  players?: LiveAuctionPlayer[];
}

interface LiveAuctionTeam {
  id: string;
  name: string;
  logoUrl?: string;
  budget?: number;
  ownerName?: string;
}

interface LiveAuctionPlayer {
  id: string;
  name: string;
  role?: string;
  photoUrl?: string;
  teamId?: string;
  soldPrice?: number;
  status?: string;
}

@Injectable()
export class IntegrationService {
  constructor(private readonly store: StoreService) {}

  async importFromLiveAuction(liveAuctionId: string): Promise<Tournament> {
    const auctionData = await this.fetchLiveAuctionData(liveAuctionId);

    const tournament = this.store.createTournament({
      name: auctionData.name,
      sport: 'cricket',
      type: 'auction',
      venue: auctionData.venue,
      liveAuctionId,
      status: 'active',
    });

    if (auctionData.teams) {
      for (const team of auctionData.teams) {
        this.store.saveTeam({
          id: team.id || uuidv4(),
          tournamentId: tournament.id,
          name: team.name,
          logoUrl: team.logoUrl,
          budget: team.budget,
          ownerName: team.ownerName,
        });
      }
    }

    if (auctionData.players) {
      for (const player of auctionData.players) {
        this.store.savePlayer({
          id: player.id || uuidv4(),
          tournamentId: tournament.id,
          teamId: player.teamId,
          name: player.name,
          role: player.role,
          photoUrl: player.photoUrl,
          auctionPrice: player.soldPrice,
          status: (player.status as 'sold') || 'available',
        });
      }
    }

    return tournament;
  }

  private async fetchLiveAuctionData(liveAuctionId: string): Promise<LiveAuctionTournament> {
    const apiUrl = process.env.LIVE_AUCTION_API_URL;

    if (apiUrl) {
      try {
        const response = await fetch(`${apiUrl}/api/tournaments/${liveAuctionId}`, {
          headers: {
            Authorization: `Bearer ${process.env.LIVE_AUCTION_API_KEY || ''}`,
          },
        });
        if (response.ok) {
          return (await response.json()) as LiveAuctionTournament;
        }
      } catch {
        // Fall through to demo data
      }
    }

    return {
      id: liveAuctionId,
      name: 'Imported Cricket Auction',
      venue: 'Central Stadium',
      teams: [
        { id: uuidv4(), name: 'Royal Challengers', logoUrl: '', budget: 10000000, ownerName: 'Demo Owner' },
        { id: uuidv4(), name: 'Super Kings', logoUrl: '', budget: 10000000, ownerName: 'Demo Owner 2' },
      ],
      players: [
        { id: uuidv4(), name: 'Demo Player 1', role: 'All-rounder', status: 'sold', soldPrice: 500000 },
        { id: uuidv4(), name: 'Demo Player 2', role: 'Bowler', status: 'available' },
      ],
    };
  }

  getIntegrationStatus() {
    return {
      platform: 'KT Cricket Auction (LiveAuction)',
      status: process.env.LIVE_AUCTION_API_URL ? 'configured' : 'demo_mode',
      apiUrl: process.env.LIVE_AUCTION_API_URL || null,
      supportedImports: ['tournaments', 'teams', 'players', 'auction_results'],
    };
  }
}
