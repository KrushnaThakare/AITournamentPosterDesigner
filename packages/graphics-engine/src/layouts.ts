import type { BrandKit } from '@studio/shared';
import type { PosterModuleType } from '@studio/shared';
import type { PosterLayout, LayoutElement } from './types';

function createBackground(brandKit: BrandKit): LayoutElement {
  const gradient = brandKit.effects.gradients[0];
  return {
    type: 'background',
    zIndex: 0,
    props: {
      fill: gradient
        ? {
            type: gradient.type,
            colors: gradient.colors,
            angle: gradient.angle || 135,
          }
        : brandKit.colors.background,
      effects: {
        particles: brandKit.effects.particles,
        lightRays: brandKit.effects.lightRays,
        smoke: brandKit.effects.smoke,
      },
    },
  };
}

function createHeaderText(
  text: string,
  brandKit: BrandKit,
  y: number,
  fontSize: number,
): LayoutElement {
  return {
    type: 'text',
    zIndex: 10,
    props: {
      text,
      x: 'center',
      y,
      fontSize,
      fontFamily: brandKit.typography.headingFont,
      fontWeight: brandKit.typography.headingWeight,
      fill: brandKit.colors.text,
      textAlign: 'center',
      letterSpacing: brandKit.typography.letterSpacing,
      shadow: brandKit.effects.shadows[0],
      glow: brandKit.effects.glow.intensity > 0 ? brandKit.effects.glow : undefined,
    },
  };
}

function createAccentBar(brandKit: BrandKit, y: number): LayoutElement {
  return {
    type: 'shape',
    zIndex: 5,
    props: {
      shape: 'rect',
      x: 'center',
      y,
      width: 200,
      height: 4,
      fill: brandKit.colors.secondary,
      rx: 2,
    },
  };
}

function createTeamLogos(
  teamAKey: string,
  teamBKey: string,
  y: number,
): LayoutElement[] {
  return [
    {
      type: 'image',
      zIndex: 8,
      dataBinding: teamAKey,
      props: { x: '25%', y, width: 120, height: 120, shape: 'circle' },
    },
    {
      type: 'text',
      zIndex: 9,
      props: { text: 'VS', x: 'center', y: y + 40, fontSize: 48, fontWeight: 700, fill: '#ffffff' },
    },
    {
      type: 'image',
      zIndex: 8,
      dataBinding: teamBKey,
      props: { x: '75%', y, width: 120, height: 120, shape: 'circle' },
    },
  ];
}

const LAYOUT_BUILDERS: Partial<Record<
  PosterModuleType,
  (brandKit: BrandKit) => LayoutElement[]
>> = {
  squad: (brandKit) => [
    createBackground(brandKit),
    createHeaderText('{{team.name}}', brandKit, 80, 56),
    createAccentBar(brandKit, 150),
    { type: 'text', zIndex: 10, dataBinding: 'team.shortName', props: { text: 'SQUAD', x: 'center', y: 180, fontSize: 24, fill: brandKit.colors.textMuted, letterSpacing: '0.3em' } },
    { type: 'image', zIndex: 7, dataBinding: 'team.logoUrl', props: { x: 'center', y: 220, width: 100, height: 100 } },
    { type: 'text', zIndex: 10, props: { text: 'FULL SQUAD REVEAL', x: 'center', y: 'bottom-120', fontSize: 18, fill: brandKit.colors.secondary } },
  ],
  captain: (brandKit) => [
    createBackground(brandKit),
    createHeaderText('TEAM CAPTAIN', brandKit, 60, 32),
    createHeaderText('{{captain.name}}', brandKit, 400, 72),
    { type: 'image', zIndex: 8, dataBinding: 'captain.photoUrl', props: { x: 'center', y: 180, width: 280, height: 350, shape: 'rounded' } },
    { type: 'text', zIndex: 10, dataBinding: 'team.name', props: { x: 'center', y: 'bottom-80', fontSize: 28, fill: brandKit.colors.secondary } },
  ],
  player_sold: (brandKit) => [
    createBackground(brandKit),
    createHeaderText('SOLD!', brandKit, 80, 80),
    { type: 'image', zIndex: 8, dataBinding: 'player.photoUrl', props: { x: 'center', y: 200, width: 300, height: 380, shape: 'rounded' } },
    createHeaderText('{{player.name}}', brandKit, 620, 48),
    { type: 'text', zIndex: 10, props: { text: 'to', x: 'center', y: 680, fontSize: 20, fill: brandKit.colors.textMuted } },
    createHeaderText('{{team.name}}', brandKit, 720, 40),
    { type: 'text', zIndex: 10, dataBinding: 'player.auctionPrice', props: { text: '₹{{player.auctionPrice}}', x: 'center', y: 'bottom-100', fontSize: 36, fill: brandKit.colors.secondary, fontWeight: 700 } },
  ],
  fixture: (brandKit) => [
    createBackground(brandKit),
    createHeaderText('{{tournament.name}}', brandKit, 60, 40),
    createHeaderText('FIXTURES', brandKit, 120, 56),
    createAccentBar(brandKit, 190),
    { type: 'text', zIndex: 10, props: { text: 'MATCH SCHEDULE', x: 'center', y: 220, fontSize: 20, fill: brandKit.colors.textMuted } },
  ],
  todays_match: (brandKit) => [
    createBackground(brandKit),
    createHeaderText("TODAY'S MATCH", brandKit, 60, 36),
    ...createTeamLogos('teamA.logoUrl', 'teamB.logoUrl', 250),
    createHeaderText('{{teamA.name}}', brandKit, 420, 32),
    createHeaderText('{{teamB.name}}', brandKit, 420, 32),
    { type: 'text', zIndex: 10, dataBinding: 'match.venue', props: { text: '📍 {{match.venue}}', x: 'center', y: 'bottom-160', fontSize: 22 } },
    { type: 'text', zIndex: 10, dataBinding: 'match.time', props: { text: '🕐 {{match.time}}', x: 'center', y: 'bottom-120', fontSize: 22 } },
  ],
  match_result: (brandKit) => [
    createBackground(brandKit),
    createHeaderText('MATCH RESULT', brandKit, 60, 36),
    createHeaderText('{{match.result.summary}}', brandKit, 500, 28),
    ...createTeamLogos('teamA.logoUrl', 'teamB.logoUrl', 200),
    { type: 'text', zIndex: 10, dataBinding: 'match.teamAScore', props: { x: '25%', y: 380, fontSize: 48, fontWeight: 700 } },
    { type: 'text', zIndex: 10, dataBinding: 'match.teamBScore', props: { x: '75%', y: 380, fontSize: 48, fontWeight: 700 } },
  ],
  champion: (brandKit) => [
    createBackground(brandKit),
    createHeaderText('🏆 CHAMPIONS 🏆', brandKit, 100, 48),
    { type: 'image', zIndex: 8, dataBinding: 'team.logoUrl', props: { x: 'center', y: 250, width: 200, height: 200 } },
    createHeaderText('{{team.name}}', brandKit, 520, 64),
    { type: 'text', zIndex: 10, dataBinding: 'tournament.name', props: { x: 'center', y: 'bottom-100', fontSize: 24, fill: brandKit.colors.textMuted } },
  ],
  auction: (brandKit) => [
    createBackground(brandKit),
    createHeaderText('PLAYER AUCTION', brandKit, 120, 56),
    createHeaderText('{{tournament.name}}', brandKit, 200, 40),
    createAccentBar(brandKit, 260),
    { type: 'text', zIndex: 10, dataBinding: 'tournament.venue', props: { text: '📍 {{tournament.venue}}', x: 'center', y: 'bottom-160', fontSize: 22 } },
    { type: 'text', zIndex: 10, dataBinding: 'tournament.startDate', props: { text: '📅 {{tournament.startDate}}', x: 'center', y: 'bottom-120', fontSize: 22 } },
  ],
  player_of_match: (brandKit) => [
    createBackground(brandKit),
    createHeaderText('PLAYER OF THE MATCH', brandKit, 60, 32),
    createHeaderText('⭐', brandKit, 120, 64),
    { type: 'image', zIndex: 8, dataBinding: 'player.photoUrl', props: { x: 'center', y: 220, width: 280, height: 350 } },
    createHeaderText('{{player.name}}', brandKit, 620, 52),
    { type: 'text', zIndex: 10, dataBinding: 'player.stats', props: { x: 'center', y: 'bottom-100', fontSize: 20, fill: brandKit.colors.secondary } },
  ],
  sponsor: (brandKit) => [
    createBackground(brandKit),
    createHeaderText('PROUDLY SPONSORED BY', brandKit, 200, 28),
    { type: 'image', zIndex: 8, dataBinding: 'sponsor.logoUrl', props: { x: 'center', y: 300, width: 300, height: 150 } },
    createHeaderText('{{sponsor.name}}', brandKit, 520, 40),
  ],
  countdown: (brandKit) => [
    createBackground(brandKit),
    createHeaderText('{{tournament.name}}', brandKit, 80, 40),
    createHeaderText('STARTS IN', brandKit, 200, 48),
    { type: 'text', zIndex: 10, dataBinding: 'countdown.days', props: { text: '{{countdown.days}}', x: 'center', y: 350, fontSize: 120, fontWeight: 700, fill: brandKit.colors.secondary } },
    { type: 'text', zIndex: 10, props: { text: 'DAYS', x: 'center', y: 500, fontSize: 32, fill: brandKit.colors.textMuted } },
  ],
  opening_ceremony: (brandKit) => [
    createBackground(brandKit),
    createHeaderText('OPENING CEREMONY', brandKit, 150, 48),
    createHeaderText('{{tournament.name}}', brandKit, 230, 36),
    createAccentBar(brandKit, 290),
    { type: 'text', zIndex: 10, dataBinding: 'tournament.venue', props: { x: 'center', y: 'bottom-120', fontSize: 24 } },
  ],
};

const DEFAULT_LAYOUT = (brandKit: BrandKit): LayoutElement[] => [
  createBackground(brandKit),
  createHeaderText('{{tournament.name}}', brandKit, 80, 48),
  createAccentBar(brandKit, 150),
  { type: 'text', zIndex: 10, props: { text: 'TOURNAMENT POSTER', x: 'center', y: 200, fontSize: 24, fill: brandKit.colors.textMuted } },
];

export function createPosterLayout(
  moduleType: PosterModuleType,
  brandKit: BrandKit,
): PosterLayout {
  const builder = LAYOUT_BUILDERS[moduleType] || DEFAULT_LAYOUT;
  return {
    moduleType,
    elements: builder(brandKit),
  };
}
