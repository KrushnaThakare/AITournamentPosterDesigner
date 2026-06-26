import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { mkdirSync, existsSync, writeFileSync } from 'fs';
import { join, extname } from 'path';
import { v4 as uuidv4 } from 'uuid';
import { StoreService } from '../store/store.service';

export type AssetCategory =
  | 'tournament_logo'
  | 'team_logo'
  | 'player_photo'
  | 'sponsor_logo'
  | 'template'
  | 'reference_poster'
  | 'general';

const ALLOWED_MIME = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/svg+xml',
]);

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

@Injectable()
export class AssetsService {
  private uploadRoot = join(process.cwd(), 'uploads');

  constructor(private readonly store: StoreService) {}

  getUploadDir(tournamentId: string, category: AssetCategory): string {
    const dir = join(this.uploadRoot, tournamentId, category);
    if (!existsSync(dir)) {
      mkdirSync(dir, { recursive: true });
    }
    return dir;
  }

  validateFile(file: Express.Multer.File): void {
    if (!file) throw new BadRequestException('No file provided');
    if (!ALLOWED_MIME.has(file.mimetype)) {
      throw new BadRequestException('Only JPEG, PNG, WebP, GIF, and SVG images are allowed');
    }
    if (file.size > MAX_FILE_SIZE) {
      throw new BadRequestException('File size must be under 10MB');
    }
  }

  buildPublicUrl(req: { protocol: string; get: (h: string) => string | undefined }, relativePath: string): string {
    const host = req.get('host') || 'localhost:4000';
    const protocol = req.protocol || 'http';
    return `${protocol}://${host}/uploads/${relativePath.replace(/\\/g, '/')}`;
  }

  saveAndAttach(
    file: Express.Multer.File,
    category: AssetCategory,
    tournamentId: string,
    entityId: string | undefined,
    req: { protocol: string; get: (h: string) => string | undefined },
  ) {
    this.validateFile(file);

    const tournament = this.store.getTournament(tournamentId);
    if (!tournament) throw new NotFoundException('Tournament not found');

    const ext = extname(file.originalname) || '.png';
    const filename = `${uuidv4()}${ext}`;
    const relativePath = join(tournamentId, category, filename);
    const dir = this.getUploadDir(tournamentId, category);
    const destPath = join(dir, filename);

    writeFileSync(destPath, file.buffer);

    const url = this.buildPublicUrl(req, relativePath);

    if (entityId) {
      this.attachToEntity(category, entityId, url, tournamentId);
    } else if (category === 'tournament_logo') {
      this.store.updateTournament(tournamentId, { logoUrl: url });
    }

    return {
      id: uuidv4(),
      url,
      filename,
      category,
      tournamentId,
      entityId,
      mimeType: file.mimetype,
      size: file.size,
      originalName: file.originalname,
    };
  }

  private attachToEntity(category: AssetCategory, entityId: string, url: string, tournamentId: string) {
    switch (category) {
      case 'team_logo': {
        const team = this.store.getTeam(entityId);
        if (!team || team.tournamentId !== tournamentId) throw new NotFoundException('Team not found');
        this.store.saveTeam({ ...team, logoUrl: url });
        break;
      }
      case 'player_photo': {
        const player = this.store.getPlayer(entityId);
        if (!player || player.tournamentId !== tournamentId) throw new NotFoundException('Player not found');
        this.store.savePlayer({ ...player, photoUrl: url, processedPhotoUrl: url });
        break;
      }
      case 'sponsor_logo': {
        const sponsor = this.store.getSponsor(entityId);
        if (!sponsor || sponsor.tournamentId !== tournamentId) throw new NotFoundException('Sponsor not found');
        this.store.saveSponsor({ ...sponsor, logoUrl: url });
        break;
      }
      default:
        break;
    }
  }

  listTournamentAssets(tournamentId: string) {
    const tournament = this.store.getTournament(tournamentId);
    if (!tournament) throw new NotFoundException('Tournament not found');

    return {
      tournament: { id: tournament.id, name: tournament.name, logoUrl: tournament.logoUrl },
      teams: this.store.getTeamsByTournament(tournamentId),
      players: this.store.getPlayersByTournament(tournamentId),
      sponsors: this.store.getSponsorsByTournament(tournamentId),
      templates: this.store.getTemplatesByTournament(tournamentId),
    };
  }
}
