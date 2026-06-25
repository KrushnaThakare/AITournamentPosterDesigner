import { Injectable, NotFoundException } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { PosterRenderer } from '@studio/graphics-engine';
import { CANVAS_FORMATS, BULK_MEDIA_KIT_MODULES } from '@studio/shared';
import type { PosterModuleType, CanvasFormat, GeneratedPoster, BulkGenerationResult } from '@studio/shared';
import { StoreService } from '../store/store.service';
import { BrandingService } from '../branding/branding.service';
import { GeneratePosterDto } from './dto/generate-poster.dto';
import { BulkGenerateDto } from './dto/bulk-generate.dto';

@Injectable()
export class GraphicsService {
  private renderer = new PosterRenderer();

  constructor(
    private readonly store: StoreService,
    private readonly brandingService: BrandingService,
  ) {}

  async generatePoster(dto: GeneratePosterDto): Promise<GeneratedPoster> {
    const tournament = this.store.getTournament(dto.tournamentId);
    if (!tournament) throw new NotFoundException('Tournament not found');

    let brandKit = this.brandingService.getBrandKit(dto.tournamentId);
    if (!brandKit) {
      brandKit = this.brandingService.generate({
        tournamentId: dto.tournamentId,
        preferredStyle: 'premium_ipl',
        personality: 'energetic',
        audience: 'general',
      });
    }

    const format = dto.format || 'instagram_feed';
    const dimensions = CANVAS_FORMATS[format as CanvasFormat];

    const teams = this.store.getTeamsByTournament(dto.tournamentId);
    const players = this.store.getPlayersByTournament(dto.tournamentId);
    const matches = this.store.getMatchesByTournament(dto.tournamentId);
    const sponsors = this.store.getSponsorsByTournament(dto.tournamentId);

    const data = this.buildDataSnapshot(
      tournament as unknown as Record<string, unknown>,
      teams,
      players,
      matches,
      sponsors,
      dto.data || {},
    );

    const result = await this.renderer.render({
      width: dimensions.width,
      height: dimensions.height,
      format: format as CanvasFormat,
      moduleType: dto.moduleType as PosterModuleType,
      brandKit,
      data,
    });

    const poster: GeneratedPoster = {
      id: uuidv4(),
      tournamentId: dto.tournamentId,
      templateId: dto.templateId || 'default',
      moduleType: dto.moduleType as PosterModuleType,
      format: format as CanvasFormat,
      imageUrl: result.dataUrl,
      dataSnapshot: data,
      createdAt: new Date().toISOString(),
    };

    return this.store.savePoster(poster);
  }

  async bulkGenerate(dto: BulkGenerateDto): Promise<BulkGenerationResult> {
    const modules = dto.modules || BULK_MEDIA_KIT_MODULES;
    const formats = dto.formats || ['instagram_feed' as CanvasFormat];
    const posters: GeneratedPoster[] = [];
    const errors: string[] = [];

    for (const moduleType of modules) {
      for (const format of formats) {
        try {
          const poster = await this.generatePoster({
            tournamentId: dto.tournamentId,
            moduleType,
            format,
          });
          posters.push(poster);
        } catch (err) {
          errors.push(`${moduleType}/${format}: ${(err as Error).message}`);
        }
      }
    }

    return {
      jobId: uuidv4(),
      status: errors.length === 0 ? 'completed' : 'completed',
      total: modules.length * formats.length,
      completed: posters.length,
      posters,
      errors: errors.length > 0 ? errors : undefined,
    };
  }

  getPosters(tournamentId: string): GeneratedPoster[] {
    return this.store.getPostersByTournament(tournamentId);
  }

  getPoster(id: string): GeneratedPoster | null {
    return this.store.getPoster(id) || null;
  }

  private buildDataSnapshot(
    tournament: Record<string, unknown>,
    teams: unknown[],
    players: unknown[],
    matches: unknown[],
    sponsors: unknown[],
    extra: Record<string, unknown>,
  ): Record<string, unknown> {
    const teamA = teams[0] as Record<string, unknown> | undefined;
    const teamB = teams[1] as Record<string, unknown> | undefined;
    const player = players[0] as Record<string, unknown> | undefined;
    const match = matches[0] as Record<string, unknown> | undefined;
    const sponsor = sponsors[0] as Record<string, unknown> | undefined;

    return {
      tournament,
      team: teamA,
      teamA,
      teamB,
      captain: player,
      player,
      match,
      sponsor,
      countdown: { days: '07' },
      ...extra,
    };
  }
}
