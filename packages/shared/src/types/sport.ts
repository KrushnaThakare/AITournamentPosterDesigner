export type Sport =
  | 'cricket'
  | 'football'
  | 'kabaddi'
  | 'volleyball'
  | 'badminton'
  | 'tennis'
  | 'basketball';

export type TournamentType =
  | 'league'
  | 'knockout'
  | 'round_robin'
  | 'auction'
  | 'friendly'
  | 'corporate';

export type UserRole =
  | 'admin'
  | 'organizer'
  | 'designer'
  | 'viewer'
  | 'sponsor';

export const SPORTS: { id: Sport; label: string; icon: string }[] = [
  { id: 'cricket', label: 'Cricket', icon: '🏏' },
  { id: 'football', label: 'Football', icon: '⚽' },
  { id: 'kabaddi', label: 'Kabaddi', icon: '🤼' },
  { id: 'volleyball', label: 'Volleyball', icon: '🏐' },
  { id: 'badminton', label: 'Badminton', icon: '🏸' },
  { id: 'tennis', label: 'Tennis', icon: '🎾' },
  { id: 'basketball', label: 'Basketball', icon: '🏀' },
];
