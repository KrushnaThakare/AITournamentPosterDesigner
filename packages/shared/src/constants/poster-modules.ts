import type { PosterModuleType } from '../types/poster';

export interface PosterModuleConfig {
  type: PosterModuleType;
  name: string;
  description: string;
  category: 'team' | 'auction' | 'match' | 'awards' | 'ceremony' | 'stats' | 'social';
  icon: string;
  dataFields: string[];
}

export const POSTER_MODULES: PosterModuleConfig[] = [
  { type: 'squad', name: 'Squad Poster', description: 'Full team roster with player photos', category: 'team', icon: '👥', dataFields: ['team.name', 'team.logoUrl', 'players'] },
  { type: 'captain', name: 'Captain Poster', description: 'Team captain spotlight', category: 'team', icon: '⭐', dataFields: ['team.name', 'captain.name', 'captain.photoUrl'] },
  { type: 'owner', name: 'Owner Poster', description: 'Team owner announcement', category: 'team', icon: '👔', dataFields: ['team.name', 'team.ownerName'] },
  { type: 'coach', name: 'Coach Poster', description: 'Team coach introduction', category: 'team', icon: '📋', dataFields: ['team.name', 'team.coachName'] },
  { type: 'auction', name: 'Auction Poster', description: 'Auction event announcement', category: 'auction', icon: '🔨', dataFields: ['tournament.name', 'tournament.date', 'tournament.venue'] },
  { type: 'player_sold', name: 'Player Sold', description: 'Player sold announcement', category: 'auction', icon: '✅', dataFields: ['player.name', 'player.photoUrl', 'team.name', 'player.auctionPrice'] },
  { type: 'player_retained', name: 'Retained Player', description: 'Retained player announcement', category: 'auction', icon: '🔒', dataFields: ['player.name', 'player.photoUrl', 'team.name'] },
  { type: 'player_unsold', name: 'Unsold Player', description: 'Unsold player status', category: 'auction', icon: '❌', dataFields: ['player.name', 'player.photoUrl'] },
  { type: 'team_reveal', name: 'Team Reveal', description: 'Dramatic team unveiling', category: 'team', icon: '🎭', dataFields: ['team.name', 'team.logoUrl', 'players'] },
  { type: 'fixture', name: 'Fixture Poster', description: 'Match schedule display', category: 'match', icon: '📅', dataFields: ['matches', 'tournament.name'] },
  { type: 'todays_match', name: "Today's Match", description: "Today's match preview", category: 'match', icon: '🏟️', dataFields: ['match.teamA', 'match.teamB', 'match.venue', 'match.time'] },
  { type: 'tomorrow_match', name: 'Tomorrow Match', description: 'Tomorrow match preview', category: 'match', icon: '⏰', dataFields: ['match.teamA', 'match.teamB', 'match.venue', 'match.time'] },
  { type: 'live_match', name: 'Live Match', description: 'Live match in progress', category: 'match', icon: '🔴', dataFields: ['match.teamA', 'match.teamB', 'match.score'] },
  { type: 'match_result', name: 'Match Result', description: 'Final match result', category: 'match', icon: '🏆', dataFields: ['match.result', 'match.teamA', 'match.teamB'] },
  { type: 'player_of_match', name: 'Player of Match', description: 'Man of the match award', category: 'awards', icon: '🌟', dataFields: ['player.name', 'player.photoUrl', 'player.stats'] },
  { type: 'player_of_series', name: 'Player of Series', description: 'Series MVP award', category: 'awards', icon: '👑', dataFields: ['player.name', 'player.photoUrl', 'player.stats'] },
  { type: 'orange_cap', name: 'Orange Cap', description: 'Top run scorer', category: 'awards', icon: '🧢', dataFields: ['player.name', 'player.stats.runs'] },
  { type: 'purple_cap', name: 'Purple Cap', description: 'Top wicket taker', category: 'awards', icon: '🎩', dataFields: ['player.name', 'player.stats.wickets'] },
  { type: 'best_batter', name: 'Best Batter', description: 'Best batting performance', category: 'awards', icon: '🏏', dataFields: ['player.name', 'player.stats'] },
  { type: 'best_bowler', name: 'Best Bowler', description: 'Best bowling performance', category: 'awards', icon: '🎯', dataFields: ['player.name', 'player.stats'] },
  { type: 'highest_strike_rate', name: 'Highest Strike Rate', description: 'Best strike rate award', category: 'awards', icon: '⚡', dataFields: ['player.name', 'player.stats.strikeRate'] },
  { type: 'highest_wickets', name: 'Highest Wickets', description: 'Most wickets award', category: 'awards', icon: '🎳', dataFields: ['player.name', 'player.stats.wickets'] },
  { type: 'fair_play', name: 'Fair Play Award', description: 'Fair play recognition', category: 'awards', icon: '🤝', dataFields: ['team.name'] },
  { type: 'champion', name: 'Champion', description: 'Tournament winner celebration', category: 'awards', icon: '🏆', dataFields: ['team.name', 'team.logoUrl'] },
  { type: 'runner_up', name: 'Runner Up', description: 'Second place recognition', category: 'awards', icon: '🥈', dataFields: ['team.name', 'team.logoUrl'] },
  { type: 'thank_you', name: 'Thank You', description: 'Tournament thank you message', category: 'ceremony', icon: '🙏', dataFields: ['tournament.name'] },
  { type: 'sponsor', name: 'Sponsor Poster', description: 'Sponsor recognition', category: 'ceremony', icon: '💼', dataFields: ['sponsor.name', 'sponsor.logoUrl'] },
  { type: 'countdown', name: 'Countdown', description: 'Event countdown timer', category: 'ceremony', icon: '⏳', dataFields: ['tournament.name', 'tournament.startDate'] },
  { type: 'opening_ceremony', name: 'Opening Ceremony', description: 'Tournament opening event', category: 'ceremony', icon: '🎉', dataFields: ['tournament.name', 'tournament.venue'] },
  { type: 'closing_ceremony', name: 'Closing Ceremony', description: 'Tournament closing event', category: 'ceremony', icon: '🎊', dataFields: ['tournament.name'] },
  { type: 'points_table', name: 'Points Table', description: 'League standings', category: 'stats', icon: '📊', dataFields: ['teams', 'standings'] },
  { type: 'auction_highlights', name: 'Auction Highlights', description: 'Top auction moments', category: 'auction', icon: '💰', dataFields: ['topSales', 'tournament.name'] },
  { type: 'social_quote', name: 'Social Quote', description: 'Motivational quote card', category: 'social', icon: '💬', dataFields: ['quote', 'player.name'] },
  { type: 'team_stats', name: 'Team Statistics', description: 'Team performance stats', category: 'stats', icon: '📈', dataFields: ['team.name', 'team.stats'] },
  { type: 'player_stats', name: 'Player Statistics', description: 'Individual player stats', category: 'stats', icon: '📋', dataFields: ['player.name', 'player.stats'] },
  { type: 'achievement', name: 'Achievement Card', description: 'Milestone achievement', category: 'awards', icon: '🎖️', dataFields: ['player.name', 'achievement.title'] },
];

export const BULK_MEDIA_KIT_MODULES: PosterModuleType[] = [
  'squad', 'captain', 'fixture', 'auction', 'opening_ceremony',
  'sponsor', 'todays_match', 'match_result', 'player_of_match',
  'champion', 'thank_you', 'points_table',
];
