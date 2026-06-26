'use client';

import { useEffect, useState, use } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Palette, Image, Layers, Download, Users, Calendar,
  Sparkles, Zap, Upload,
} from 'lucide-react';
import { DashboardLayout, DashboardHeader } from '@/components/dashboard/layout';
import { api } from '@/lib/api';

export default function TournamentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [tournament, setTournament] = useState<Record<string, unknown> | null>(null);
  const [teams, setTeams] = useState<unknown[]>([]);
  const [posters, setPosters] = useState<unknown[]>([]);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    Promise.all([
      api.tournaments.get(id),
      api.tournaments.teams(id),
      api.graphics.byTournament(id).catch(() => []),
    ]).then(([t, tm, p]) => {
      setTournament(t as Record<string, unknown>);
      setTeams(tm);
      setPosters(p);
    });
  }, [id]);

  const handleBulkGenerate = async () => {
    setGenerating(true);
    try {
      const result = await api.graphics.bulkGenerate({ tournamentId: id }) as { posters: unknown[] };
      setPosters(result.posters || []);
    } catch (err) {
      console.error(err);
      alert('Generation failed. Is the API running?');
    } finally {
      setGenerating(false);
    }
  };

  const brandKit = tournament?.brandKit as Record<string, unknown> | undefined;
  const colors = brandKit?.colors as Record<string, string> | undefined;

  const quickActions = [
    { href: `/dashboard/tournament/${id}/assets`, label: 'Upload Assets', icon: Upload, desc: 'Photos, logos, templates' },
    { href: `/dashboard/brand?tournament=${id}`, label: 'Brand Kit', icon: Palette, desc: 'View & edit brand identity' },
    { href: `/dashboard/generate?tournament=${id}`, label: 'Generate Posters', icon: Image, desc: 'Create individual posters' },
    { href: `/dashboard/studio?tournament=${id}`, label: 'Template Studio', icon: Layers, desc: 'Canva-like editor' },
    { href: `/dashboard/gallery?tournament=${id}`, label: 'Gallery', icon: Download, desc: 'View & export posters' },
  ];

  return (
    <DashboardLayout>
      <DashboardHeader
        title={String(tournament?.name || 'Tournament')}
        subtitle={`${tournament?.sport || 'cricket'} tournament`}
      />

      {colors && (
        <div className="glass-card mb-8">
          <h3 className="font-bold mb-4 flex items-center gap-2">
            <Palette className="w-4 h-4 text-purple-400" /> Brand Kit
          </h3>
          <div className="flex items-center gap-4">
            {['primary', 'secondary', 'background'].map((key) => (
              <div key={key} className="flex items-center gap-2">
                <div
                  className="w-10 h-10 rounded-lg border border-white/10"
                  style={{ background: String(colors[key] || '') }}
                />
                <span className="text-xs text-muted-foreground capitalize">{key}</span>
              </div>
            ))}
            {Array.isArray(colors?.accent) && (colors.accent as string[]).slice(0, 1).map((c, i) => (
              <div key={`accent-${i}`} className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-lg border border-white/10" style={{ background: c }} />
                <span className="text-xs text-muted-foreground">Accent</span>
              </div>
            ))}
            <div className="ml-auto text-sm text-muted-foreground">
              Style: <span className="text-foreground font-medium">{String(brandKit?.style || '').replace(/_/g, ' ')}</span>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="glass-card !p-4">
          <Users className="w-5 h-5 text-purple-400 mb-2" />
          <p className="text-2xl font-bold">{teams.length}</p>
          <p className="text-sm text-muted-foreground">Teams</p>
        </div>
        <div className="glass-card !p-4">
          <Image className="w-5 h-5 text-pink-400 mb-2" />
          <p className="text-2xl font-bold">{posters.length}</p>
          <p className="text-sm text-muted-foreground">Posters Generated</p>
        </div>
        <div className="glass-card !p-4">
          <Calendar className="w-5 h-5 text-cyan-400 mb-2" />
          <p className="text-2xl font-bold capitalize">{String(tournament?.status || 'draft')}</p>
          <p className="text-sm text-muted-foreground">Status</p>
        </div>
        <div className="glass-card !p-4 flex flex-col justify-center">
          <button
            onClick={handleBulkGenerate}
            disabled={generating}
            className="btn-primary text-sm py-2 w-full disabled:opacity-50"
          >
            {generating ? (
              <><Zap className="w-4 h-4 animate-pulse" /> Generating...</>
            ) : (
              <><Sparkles className="w-4 h-4" /> Bulk Generate Kit</>
            )}
          </button>
        </div>
      </div>

      <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
      <div className="grid md:grid-cols-2 gap-4 mb-8">
        {quickActions.map((action, i) => (
          <motion.div
            key={action.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Link href={action.href}>
              <div className="glass-card hover:bg-white/[0.07] transition-all group cursor-pointer !p-5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <action.icon className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="font-bold group-hover:text-purple-300 transition-colors">{action.label}</h3>
                    <p className="text-sm text-muted-foreground">{action.desc}</p>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {posters.length > 0 && (
        <>
          <h2 className="text-xl font-bold mb-4">Recent Posters</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {posters.slice(0, 8).map((poster: unknown, i) => {
              const p = poster as { id: string; moduleType: string; imageUrl: string };
              return (
                <div key={p.id || i} className="glass rounded-xl overflow-hidden aspect-square relative group">
                  {p.imageUrl && (
                    <img src={p.imageUrl} alt={p.moduleType} className="w-full h-full object-cover" />
                  )}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                    <span className="text-xs font-medium capitalize">{p.moduleType?.replace(/_/g, ' ')}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </DashboardLayout>
  );
}
