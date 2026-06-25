'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Plus, Trophy, Image, Palette, Zap, ArrowRight } from 'lucide-react';
import { DashboardLayout, DashboardHeader } from '@/components/dashboard/layout';
import { api } from '@/lib/api';

interface Tournament {
  id: string;
  name: string;
  sport: string;
  status: string;
  createdAt: string;
}

export default function DashboardPage() {
  const [tournaments, setTournaments] = useState<Tournament[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.tournaments.list()
      .then((data) => setTournaments(data as Tournament[]))
      .catch(() => setTournaments([]))
      .finally(() => setLoading(false));
  }, []);

  const stats = [
    { label: 'Tournaments', value: tournaments.length, icon: Trophy, color: 'text-purple-400' },
    { label: 'Poster Modules', value: '36+', icon: Image, color: 'text-pink-400' },
    { label: 'Theme Styles', value: '20+', icon: Palette, color: 'text-cyan-400' },
    { label: 'Avg. Generation', value: '<5s', icon: Zap, color: 'text-yellow-400' },
  ];

  return (
    <DashboardLayout>
      <DashboardHeader
        title="Dashboard"
        subtitle="Manage your tournaments and generate professional sports graphics"
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card !p-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold mt-1">{stat.value}</p>
              </div>
              <stat.icon className={`w-8 h-8 ${stat.color} opacity-60`} />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">Your Tournaments</h2>
        <Link href="/dashboard/create" className="btn-primary text-sm py-2 px-4">
          <Plus className="w-4 h-4" /> New Tournament
        </Link>
      </div>

      {loading ? (
        <div className="glass-card text-center py-12 text-muted-foreground">Loading...</div>
      ) : tournaments.length === 0 ? (
        <div className="glass-card text-center py-16">
          <Trophy className="w-12 h-12 text-purple-400 mx-auto mb-4 opacity-60" />
          <h3 className="text-xl font-bold mb-2">No tournaments yet</h3>
          <p className="text-muted-foreground mb-6">Create your first tournament to start generating graphics</p>
          <Link href="/dashboard/create" className="btn-primary">
            <Plus className="w-4 h-4" /> Create Tournament
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {tournaments.map((t) => (
            <Link key={t.id} href={`/dashboard/tournament/${t.id}`}>
              <div className="glass-card hover:bg-white/[0.07] transition-all group cursor-pointer">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-lg group-hover:text-purple-300 transition-colors">{t.name}</h3>
                    <p className="text-sm text-muted-foreground capitalize">{t.sport} &middot; {t.status}</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-purple-400 transition-colors" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
