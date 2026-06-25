import { IsString, IsOptional, IsObject } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class GeneratePosterDto {
  @ApiProperty()
  @IsString()
  tournamentId!: string;

  @ApiProperty({ example: 'player_sold' })
  @IsString()
  moduleType!: string;

  @ApiPropertyOptional({ example: 'instagram_feed' })
  @IsOptional()
  @IsString()
  format?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  templateId?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsObject()
  data?: Record<string, unknown>;
}
