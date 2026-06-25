import { IsString, IsOptional, IsArray, IsBoolean } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class BulkGenerateDto {
  @ApiProperty()
  @IsString()
  tournamentId!: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsArray()
  modules?: string[];

  @ApiPropertyOptional()
  @IsOptional()
  @IsArray()
  formats?: string[];

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  includeCaptions?: boolean;
}
