'use client';

import { useEffect, useState, use } from 'react';
import Link from 'next/link';
import { Users, Building2, User, ImagePlus, FileImage } from 'lucide-react';
import { DashboardLayout, DashboardHeader } from '@/components/dashboard/layout';
import { FileUpload, ImageThumb } from '@/components/upload/file-upload';
import { api } from '@/lib/api';

interface Team { id: string; name: string; logoUrl?: string }
interface Player { id: string; name: string; role?: string; photoUrl?: string }
interface Sponsor { id: string; name: string; logoUrl?: string }
interface Template { id: string; name: string; imageUrl: string; moduleType?: string }

export default function AssetsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: tournamentId } = use(params);
  const [tournament, setTournament] = useState<Record<string, unknown> | null>(null);
  const [teams, setTeams] = useState<Team[]>([]);
  const [players, setPlayers] = useState<Player[]>([]);
  const [sponsors, setSponsors] = useState<Sponsor[]>([]);
  const [templates, setTemplates] = useState<Template[]>([]);
  const [newSponsorName, setNewSponsorName] = useState('');
  const [templateName, setTemplateName] = useState('');

  const refresh = () => {
    Promise.all([
      api.tournaments.get(tournamentId),
      api.assets.list(tournamentId),
      api.templates.list(tournamentId),
    ]).then(([t, assets, tmpl]) => {
      setTournament(t as Record<string, unknown>);
      const a = assets as { teams: Team[]; players: Player[]; sponsors: Sponsor[]; tournament: { logoUrl?: string } };
      setTeams(a.teams || []);
      setPlayers(a.players || []);
      setSponsors(a.sponsors || []);
      setTemplates(tmpl as Template[]);
    });
  };

  useEffect(() => { refresh(); }, [tournamentId]);

  const handleAddSponsor = async () => {
    if (!newSponsorName.trim()) return;
    await api.tournaments.createSponsor(tournamentId, { name: newSponsorName.trim() });
    setNewSponsorName('');
    refresh();
  };

  const handleSaveTemplate = async (imageUrl: string) => {
    const name = templateName.trim() || `Template ${templates.length + 1}`;
    await api.templates.create({
      tournamentId,
      name,
      imageUrl,
    });
    setTemplateName('');
    refresh();
  };

  return (
    <DashboardLayout>
      <DashboardHeader
        title="Upload Assets"
        subtitle={String(tournament?.name || 'Manage photos, logos, and templates')}
      />

      <div className="mb-6">
        <Link href={`/dashboard/tournament/${tournamentId}`} className="text-sm text-purple-400 hover:underline">
          ← Back to tournament
        </Link>
      </div>

      <div className="space-y-8">
        {/* Tournament Logo */}
        <section className="glass-card">
          <div className="flex items-center gap-2 mb-4">
            <Building2 className="w-5 h-5 text-purple-400" />
            <h2 className="font-bold text-lg">Tournament Logo</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <FileUpload
              tournamentId={tournamentId}
              category="tournament_logo"
              label="Upload tournament logo"
              currentUrl={tournament?.logoUrl as string | undefined}
              onUploaded={refresh}
            />
            <div className="flex items-center justify-center">
              <ImageThumb
                url={tournament?.logoUrl as string | undefined}
                alt="Tournament logo"
                className="w-32 h-32"
              />
            </div>
          </div>
        </section>

        {/* Team Logos */}
        <section className="glass-card">
          <div className="flex items-center gap-2 mb-4">
            <Users className="w-5 h-5 text-pink-400" />
            <h2 className="font-bold text-lg">Team Logos</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {teams.map((team) => (
              <div key={team.id} className="glass rounded-xl p-4 space-y-3">
                <div className="flex items-center gap-3">
                  <ImageThumb url={team.logoUrl} alt={team.name} className="w-12 h-12" />
                  <div>
                    <p className="font-medium">{team.name}</p>
                    <p className="text-xs text-muted-foreground">Team logo</p>
                  </div>
                </div>
                <FileUpload
                  tournamentId={tournamentId}
                  category="team_logo"
                  entityId={team.id}
                  label={`Upload logo for ${team.name}`}
                  currentUrl={team.logoUrl}
                  onUploaded={refresh}
                />
              </div>
            ))}
          </div>
        </section>

        {/* Player Photos */}
        <section className="glass-card">
          <div className="flex items-center gap-2 mb-4">
            <User className="w-5 h-5 text-cyan-400" />
            <h2 className="font-bold text-lg">Player Photos</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {players.map((player) => (
              <div key={player.id} className="glass rounded-xl p-4 space-y-3">
                <div className="flex items-center gap-3">
                  <ImageThumb url={player.photoUrl} alt={player.name} className="w-12 h-12" />
                  <div>
                    <p className="font-medium">{player.name}</p>
                    <p className="text-xs text-muted-foreground capitalize">{player.role || 'Player'}</p>
                  </div>
                </div>
                <FileUpload
                  tournamentId={tournamentId}
                  category="player_photo"
                  entityId={player.id}
                  label={`Upload photo for ${player.name}`}
                  currentUrl={player.photoUrl}
                  onUploaded={refresh}
                />
              </div>
            ))}
          </div>
        </section>

        {/* Sponsors */}
        <section className="glass-card">
          <div className="flex items-center gap-2 mb-4">
            <Building2 className="w-5 h-5 text-yellow-400" />
            <h2 className="font-bold text-lg">Sponsor Logos</h2>
          </div>
          <div className="flex gap-2 mb-6">
            <input
              type="text"
              value={newSponsorName}
              onChange={(e) => setNewSponsorName(e.target.value)}
              placeholder="Sponsor name"
              className="flex-1 px-4 py-2 rounded-xl glass border border-white/10 focus:border-purple-500 focus:outline-none text-sm"
            />
            <button onClick={handleAddSponsor} className="btn-primary text-sm py-2 px-4">
              Add Sponsor
            </button>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {sponsors.map((sponsor) => (
              <div key={sponsor.id} className="glass rounded-xl p-4 space-y-3">
                <div className="flex items-center gap-3">
                  <ImageThumb url={sponsor.logoUrl} alt={sponsor.name} className="w-12 h-12" />
                  <p className="font-medium">{sponsor.name}</p>
                </div>
                <FileUpload
                  tournamentId={tournamentId}
                  category="sponsor_logo"
                  entityId={sponsor.id}
                  label={`Upload logo for ${sponsor.name}`}
                  currentUrl={sponsor.logoUrl}
                  onUploaded={refresh}
                />
              </div>
            ))}
          </div>
        </section>

        {/* Templates & Reference Images */}
        <section className="glass-card">
          <div className="flex items-center gap-2 mb-4">
            <FileImage className="w-5 h-5 text-green-400" />
            <h2 className="font-bold text-lg">Templates & Reference Images</h2>
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            Upload custom poster templates or reference images for AI brand inspiration.
          </p>
          <div className="mb-4">
            <input
              type="text"
              value={templateName}
              onChange={(e) => setTemplateName(e.target.value)}
              placeholder="Template name (optional)"
              className="w-full px-4 py-2 rounded-xl glass border border-white/10 focus:border-purple-500 focus:outline-none text-sm"
            />
          </div>
          <FileUpload
            tournamentId={tournamentId}
            category="template"
            label="Upload template or reference image"
            onUploaded={(result) => handleSaveTemplate(result.url)}
          />

          {templates.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              {templates.map((t) => (
                <div key={t.id} className="glass rounded-xl overflow-hidden">
                  <img src={t.imageUrl} alt={t.name} className="aspect-square object-cover w-full" />
                  <div className="p-2">
                    <p className="text-xs font-medium truncate">{t.name}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Reference poster for brand kit */}
        <section className="glass-card">
          <div className="flex items-center gap-2 mb-4">
            <ImagePlus className="w-5 h-5 text-purple-400" />
            <h2 className="font-bold text-lg">Brand Inspiration Poster</h2>
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            Upload a reference sports poster — AI will analyze its style for your brand kit.
          </p>
          <FileUpload
            tournamentId={tournamentId}
            category="reference_poster"
            label="Upload reference poster"
            onUploaded={async (result) => {
              await api.branding.analyzeInspiration(result.url);
              refresh();
            }}
          />
        </section>
      </div>
    </DashboardLayout>
  );
}
