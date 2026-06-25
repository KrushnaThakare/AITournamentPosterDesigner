import { IsString, IsOptional, IsIn } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateTournamentDto {
  @ApiProperty({ example: 'Premier Cricket League 2026' })
  @IsString()
  name!: string;

  @ApiPropertyOptional({ example: 'cricket' })
  @IsOptional()
  @IsIn(['cricket', 'football', 'kabaddi', 'volleyball', 'badminton', 'tennis', 'basketball'])
  sport?: string;

  @ApiPropertyOptional({ example: 'league' })
  @IsOptional()
  @IsIn(['league', 'knockout', 'round_robin', 'auction', 'friendly', 'corporate'])
  type?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  venue?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  startDate?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  liveAuctionId?: string;
}
