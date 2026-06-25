import { IsString, IsOptional, IsIn } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class GenerateBrandKitDto {
  @ApiProperty()
  @IsString()
  tournamentId!: string;

  @ApiProperty({ example: 'premium_ipl' })
  @IsIn([
    'premium_ipl', 'luxury_gold', 'minimal', 'neon', 'royal',
    'dark', 'modern', 'gaming', 'futuristic', 'retro', 'surprise_me',
  ])
  preferredStyle!: string;

  @ApiProperty({ example: 'energetic' })
  @IsIn(['professional', 'energetic', 'luxury', 'playful', 'corporate', 'aggressive', 'elegant'])
  personality!: string;

  @ApiProperty({ example: 'general' })
  @IsIn(['general', 'youth', 'corporate', 'local_community', 'professional'])
  audience!: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  primaryColor?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  secondaryColor?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  referencePosterUrl?: string;
}
