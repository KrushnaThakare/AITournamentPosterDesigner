import { Controller, Get, Post, Body, Param, NotFoundException } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { TournamentsService } from './tournaments.service';
import { CreateTournamentDto } from './dto/create-tournament.dto';

@ApiTags('tournaments')
@Controller('tournaments')
export class TournamentsController {
  constructor(private readonly tournamentsService: TournamentsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new tournament' })
  create(@Body() dto: CreateTournamentDto) {
    const tournament = this.tournamentsService.create(dto);
    this.tournamentsService.seedDemoData(tournament.id);
    return tournament;
  }

  @Get()
  @ApiOperation({ summary: 'List all tournaments' })
  findAll() {
    return this.tournamentsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get tournament by ID' })
  findOne(@Param('id') id: string) {
    const tournament = this.tournamentsService.findOne(id);
    if (!tournament) throw new NotFoundException('Tournament not found');
    return tournament;
  }

  @Get(':id/teams')
  getTeams(@Param('id') id: string) {
    return this.tournamentsService.getTeams(id);
  }

  @Get(':id/players')
  getPlayers(@Param('id') id: string) {
    return this.tournamentsService.getPlayers(id);
  }

  @Get(':id/matches')
  getMatches(@Param('id') id: string) {
    return this.tournamentsService.getMatches(id);
  }

  @Get(':id/sponsors')
  getSponsors(@Param('id') id: string) {
    return this.tournamentsService.getSponsors(id);
  }

  @Post(':id/sponsors')
  createSponsor(
    @Param('id') id: string,
    @Body() body: { name: string; logoUrl?: string; tier?: string; website?: string },
  ) {
    return this.tournamentsService.createSponsor(id, body);
  }
}
