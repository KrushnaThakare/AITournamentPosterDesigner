-- AI Tournament Media Studio Database Schema

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users & Auth (extends Supabase auth.users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  role TEXT NOT NULL DEFAULT 'organizer' CHECK (role IN ('admin', 'organizer', 'designer', 'viewer', 'sponsor')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Tournaments
CREATE TABLE tournaments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  sport TEXT NOT NULL DEFAULT 'cricket',
  type TEXT NOT NULL DEFAULT 'league',
  logo_url TEXT,
  venue TEXT,
  start_date DATE,
  end_date DATE,
  live_auction_id TEXT,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'active', 'completed', 'archived')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Brand Kits
CREATE TABLE brand_kits (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  tournament_id UUID NOT NULL REFERENCES tournaments(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  style TEXT NOT NULL,
  colors JSONB NOT NULL,
  typography JSONB NOT NULL,
  effects JSONB NOT NULL,
  components JSONB NOT NULL,
  rules JSONB NOT NULL,
  background_style TEXT,
  poster_style TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE tournaments ADD COLUMN brand_kit_id UUID REFERENCES brand_kits(id);

-- Teams
CREATE TABLE teams (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  tournament_id UUID NOT NULL REFERENCES tournaments(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  short_name TEXT,
  logo_url TEXT,
  primary_color TEXT,
  secondary_color TEXT,
  captain_id UUID,
  owner_name TEXT,
  coach_name TEXT,
  budget DECIMAL(12, 2),
  players_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Players
CREATE TABLE players (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  tournament_id UUID NOT NULL REFERENCES tournaments(id) ON DELETE CASCADE,
  team_id UUID REFERENCES teams(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  role TEXT,
  photo_url TEXT,
  processed_photo_url TEXT,
  jersey_number INTEGER,
  stats JSONB DEFAULT '{}',
  auction_price DECIMAL(12, 2),
  status TEXT DEFAULT 'available' CHECK (status IN ('available', 'sold', 'unsold', 'retained')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE teams ADD CONSTRAINT fk_captain FOREIGN KEY (captain_id) REFERENCES players(id) ON DELETE SET NULL;

-- Matches
CREATE TABLE matches (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  tournament_id UUID NOT NULL REFERENCES tournaments(id) ON DELETE CASCADE,
  match_number INTEGER NOT NULL,
  team_a_id UUID NOT NULL REFERENCES teams(id),
  team_b_id UUID NOT NULL REFERENCES teams(id),
  venue TEXT,
  match_date DATE NOT NULL,
  match_time TIME,
  status TEXT NOT NULL DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'live', 'completed', 'cancelled')),
  result JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Sponsors
CREATE TABLE sponsors (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  tournament_id UUID NOT NULL REFERENCES tournaments(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  logo_url TEXT NOT NULL,
  tier TEXT NOT NULL DEFAULT 'partner' CHECK (tier IN ('title', 'gold', 'silver', 'bronze', 'partner')),
  website TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Poster Templates
CREATE TABLE poster_templates (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  module_type TEXT NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  sport TEXT DEFAULT 'cricket',
  format TEXT NOT NULL DEFAULT 'instagram_feed',
  thumbnail_url TEXT,
  is_premium BOOLEAN DEFAULT FALSE,
  is_custom BOOLEAN DEFAULT FALSE,
  user_id UUID REFERENCES profiles(id),
  layers JSONB NOT NULL DEFAULT '[]',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Generated Posters
CREATE TABLE generated_posters (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  tournament_id UUID NOT NULL REFERENCES tournaments(id) ON DELETE CASCADE,
  template_id UUID REFERENCES poster_templates(id),
  module_type TEXT NOT NULL,
  format TEXT NOT NULL,
  image_url TEXT NOT NULL,
  thumbnail_url TEXT,
  data_snapshot JSONB,
  captions JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Bulk Generation Jobs
CREATE TABLE generation_jobs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  tournament_id UUID NOT NULL REFERENCES tournaments(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'queued' CHECK (status IN ('queued', 'processing', 'completed', 'failed')),
  total INTEGER NOT NULL DEFAULT 0,
  completed INTEGER NOT NULL DEFAULT 0,
  modules JSONB NOT NULL,
  formats JSONB NOT NULL,
  errors JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMPTZ
);

-- Theme Marketplace
CREATE TABLE marketplace_themes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  creator_id UUID REFERENCES profiles(id),
  name TEXT NOT NULL,
  description TEXT,
  style TEXT NOT NULL,
  preview_url TEXT,
  price DECIMAL(10, 2) DEFAULT 0,
  is_official BOOLEAN DEFAULT FALSE,
  downloads INTEGER DEFAULT 0,
  rating DECIMAL(3, 2) DEFAULT 0,
  brand_config JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_tournaments_user ON tournaments(user_id);
CREATE INDEX idx_teams_tournament ON teams(tournament_id);
CREATE INDEX idx_players_tournament ON players(tournament_id);
CREATE INDEX idx_players_team ON players(team_id);
CREATE INDEX idx_matches_tournament ON matches(tournament_id);
CREATE INDEX idx_posters_tournament ON generated_posters(tournament_id);
CREATE INDEX idx_jobs_tournament ON generation_jobs(tournament_id);

-- Row Level Security
ALTER TABLE tournaments ENABLE ROW LEVEL SECURITY;
ALTER TABLE brand_kits ENABLE ROW LEVEL SECURITY;
ALTER TABLE teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE players ENABLE ROW LEVEL SECURITY;
ALTER TABLE matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE sponsors ENABLE ROW LEVEL SECURITY;
ALTER TABLE generated_posters ENABLE ROW LEVEL SECURITY;

CREATE POLICY tournaments_owner ON tournaments FOR ALL USING (user_id = auth.uid());
CREATE POLICY brand_kits_owner ON brand_kits FOR ALL USING (
  tournament_id IN (SELECT id FROM tournaments WHERE user_id = auth.uid())
);
