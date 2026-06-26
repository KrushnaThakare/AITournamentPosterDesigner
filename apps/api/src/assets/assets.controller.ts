import {
  Controller,
  Post,
  Get,
  Param,
  UploadedFile,
  UseInterceptors,
  Body,
  Req,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiOperation, ApiConsumes, ApiBody } from '@nestjs/swagger';
import { memoryStorage } from 'multer';
import type { Request } from 'express';
import { AssetsService, AssetCategory } from './assets.service';

@ApiTags('assets')
@Controller('assets')
export class AssetsController {
  constructor(private readonly assetsService: AssetsService) {}

  @Post('upload')
  @ApiOperation({ summary: 'Upload image (logo, photo, template, etc.)' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: { type: 'string', format: 'binary' },
        category: { type: 'string', example: 'player_photo' },
        tournamentId: { type: 'string' },
        entityId: { type: 'string' },
      },
      required: ['file', 'category', 'tournamentId'],
    },
  })
  @UseInterceptors(
    FileInterceptor('file', {
      storage: memoryStorage(),
      limits: { fileSize: 10 * 1024 * 1024 },
    }),
  )
  upload(
    @UploadedFile() file: Express.Multer.File,
    @Body('category') category: AssetCategory,
    @Body('tournamentId') tournamentId: string,
    @Body('entityId') entityId: string | undefined,
    @Req() req: Request,
  ) {
    return this.assetsService.saveAndAttach(file, category, tournamentId, entityId, req);
  }

  @Get('tournament/:tournamentId')
  @ApiOperation({ summary: 'List all assets for a tournament' })
  list(@Param('tournamentId') tournamentId: string) {
    return this.assetsService.listTournamentAssets(tournamentId);
  }
}
