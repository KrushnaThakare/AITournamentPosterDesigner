import { Injectable, NotFoundException } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { StoreService } from '../store/store.service';

export interface CustomTemplate {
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
export class TemplatesService {
  constructor(private readonly store: StoreService) {}

  create(data: {
    tournamentId: string;
    name: string;
    imageUrl: string;
    description?: string;
    moduleType?: string;
    format?: string;
  }): CustomTemplate {
    const tournament = this.store.getTournament(data.tournamentId);
    if (!tournament) throw new NotFoundException('Tournament not found');

    const template: CustomTemplate = {
      id: uuidv4(),
      tournamentId: data.tournamentId,
      name: data.name,
      description: data.description,
      imageUrl: data.imageUrl,
      moduleType: data.moduleType,
      format: data.format || 'instagram_feed',
      isCustom: true,
      createdAt: new Date().toISOString(),
    };

    return this.store.saveTemplate(template);
  }

  listByTournament(tournamentId: string): CustomTemplate[] {
    return this.store.getTemplatesByTournament(tournamentId);
  }

  get(id: string): CustomTemplate | null {
    return this.store.getTemplate(id) || null;
  }

  delete(id: string): void {
    const template = this.store.getTemplate(id);
    if (!template) throw new NotFoundException('Template not found');
    this.store.deleteTemplate(id);
  }
}
