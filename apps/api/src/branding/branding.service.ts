import { Injectable, NotFoundException } from '@nestjs/common';
import { generateBrandKit, analyzeInspiration, generateInspiredBrandOverrides } from '@studio/brand-kit';
import { StoreService } from '../store/store.service';
import { GenerateBrandKitDto } from './dto/generate-brand-kit.dto';
import type { BrandKit, BrandKitInput } from '@studio/shared';

@Injectable()
export class BrandingService {
  constructor(private readonly store: StoreService) {}

  generate(dto: GenerateBrandKitDto): BrandKit {
    const tournament = this.store.getTournament(dto.tournamentId);
    if (!tournament) throw new NotFoundException('Tournament not found');

    let input: BrandKitInput = {
      tournamentName: tournament.name,
      sport: tournament.sport,
      tournamentType: tournament.type,
      preferredStyle: dto.preferredStyle as BrandKitInput['preferredStyle'],
      personality: dto.personality as BrandKitInput['personality'],
      audience: dto.audience as BrandKitInput['audience'],
      primaryColor: dto.primaryColor,
      secondaryColor: dto.secondaryColor,
      referencePosterUrl: dto.referencePosterUrl,
    };

    if (dto.referencePosterUrl) {
      const analysis = analyzeInspiration(dto.referencePosterUrl);
      const overrides = generateInspiredBrandOverrides(analysis);
      input = { ...input, ...overrides };
    }

    const brandKit = generateBrandKit(input, dto.tournamentId);
    return this.store.saveBrandKit(brandKit);
  }

  getBrandKit(tournamentId: string): BrandKit | null {
    const tournament = this.store.getTournament(tournamentId);
    if (!tournament?.brandKitId) return null;
    return this.store.getBrandKit(tournament.brandKitId) || null;
  }

  analyzeInspiration(imageUrl: string) {
    return analyzeInspiration(imageUrl);
  }
}
