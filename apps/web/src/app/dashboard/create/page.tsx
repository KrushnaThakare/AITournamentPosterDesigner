'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Sparkles, ChevronRight, ChevronLeft } from 'lucide-react';
import { DashboardLayout, DashboardHeader } from '@/components/dashboard/layout';
import { THEME_PRESETS, SPORTS } from '@studio/shared';
import { api } from '@/lib/api';

const personalities = [
  { id: 'energetic', label: 'Energetic', emoji: '⚡' },
  { id: 'professional', label: 'Professional', emoji: '💼' },
  { id: 'luxury', label: 'Luxury', emoji: '👑' },
  { id: 'playful', label: 'Playful', emoji: '🎮' },
  { id: 'corporate', label: 'Corporate', emoji: '🏢' },
  { id: 'elegant', label: 'Elegant', emoji: '✨' },
];

export default function CreateTournamentPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '',
    sport: 'cricket',
    type: 'league',
    venue: '',
    preferredStyle: 'premium_ipl',
    personality: 'energetic',
    audience: 'general',
    primaryColor: '',
    secondaryColor: '',
  });

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const tournament = await api.tournaments.create({
        name: form.name,
        sport: form.sport,
        type: form.type,
        venue: form.venue,
      }) as { id: string };

      await api.branding.generate({
        tournamentId: tournament.id,
        preferredStyle: form.preferredStyle,
        personality: form.personality,
        audience: form.audience,
        primaryColor: form.primaryColor || undefined,
        secondaryColor: form.secondaryColor || undefined,
      });

      router.push(`/dashboard/tournament/${tournament.id}/assets`);
    } catch (err) {
      console.error(err);
      alert('Failed to create tournament. Make sure the API is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <DashboardHeader
        title="Create Tournament"
        subtitle="Set up your tournament and generate an AI brand kit"
      />

      <div className="flex items-center gap-2 mb-8">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center gap-2 flex-1">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
              step >= s ? 'bg-purple-500 text-white' : 'glass text-muted-foreground'
            }`}>
              {s}
            </div>
            {s < 3 && <div className={`flex-1 h-0.5 ${step > s ? 'bg-purple-500' : 'bg-white/10'}`} />}
          </div>
        ))}
      </div>

      <motion.div
        key={step}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="glass-card max-w-2xl"
      >
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold">Tournament Details</h2>
            <div>
              <label className="block text-sm font-medium mb-2">Tournament Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Premier Cricket League 2026"
                className="w-full px-4 py-3 rounded-xl glass border border-white/10 focus:border-purple-500 focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Sport</label>
              <div className="grid grid-cols-4 gap-2">
                {SPORTS.slice(0, 4).map((sport) => (
                  <button
                    key={sport.id}
                    onClick={() => setForm({ ...form, sport: sport.id })}
                    className={`p-3 rounded-xl text-center transition-all ${
                      form.sport === sport.id ? 'bg-purple-500/20 border border-purple-500/50' : 'glass hover:bg-white/5'
                    }`}
                  >
                    <span className="text-2xl block mb-1">{sport.icon}</span>
                    <span className="text-xs">{sport.label}</span>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Venue</label>
              <input
                type="text"
                value={form.venue}
                onChange={(e) => setForm({ ...form, venue: e.target.value })}
                placeholder="Wankhede Stadium, Mumbai"
                className="w-full px-4 py-3 rounded-xl glass border border-white/10 focus:border-purple-500 focus:outline-none"
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold">Brand Personality</h2>
            <div className="grid grid-cols-3 gap-3">
              {personalities.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setForm({ ...form, personality: p.id })}
                  className={`p-4 rounded-xl text-center transition-all ${
                    form.personality === p.id ? 'bg-purple-500/20 border border-purple-500/50' : 'glass hover:bg-white/5'
                  }`}
                >
                  <span className="text-2xl block mb-1">{p.emoji}</span>
                  <span className="text-sm font-medium">{p.label}</span>
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Primary Color (optional)</label>
                <input
                  type="color"
                  value={form.primaryColor || '#1a0533'}
                  onChange={(e) => setForm({ ...form, primaryColor: e.target.value })}
                  className="w-full h-12 rounded-xl cursor-pointer"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Secondary Color (optional)</label>
                <input
                  type="color"
                  value={form.secondaryColor || '#e91e8c'}
                  onChange={(e) => setForm({ ...form, secondaryColor: e.target.value })}
                  className="w-full h-12 rounded-xl cursor-pointer"
                />
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold">Choose Your Style</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {THEME_PRESETS.map((theme) => (
                <button
                  key={theme.id}
                  onClick={() => setForm({ ...form, preferredStyle: theme.id })}
                  className={`rounded-xl overflow-hidden transition-all ${
                    form.preferredStyle === theme.id ? 'ring-2 ring-purple-500 scale-[1.02]' : 'hover:scale-[1.02]'
                  }`}
                >
                  <div className="h-20" style={{ background: theme.preview }} />
                  <div className="p-3 glass text-left">
                    <p className="text-sm font-medium">{theme.name}</p>
                    <p className="text-xs text-muted-foreground line-clamp-1">{theme.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex justify-between mt-8 pt-6 border-t border-white/5">
          {step > 1 ? (
            <button onClick={() => setStep(step - 1)} className="btn-secondary">
              <ChevronLeft className="w-4 h-4" /> Back
            </button>
          ) : <div />}

          {step < 3 ? (
            <button
              onClick={() => setStep(step + 1)}
              disabled={step === 1 && !form.name}
              className="btn-primary disabled:opacity-50"
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button onClick={handleSubmit} disabled={loading} className="btn-primary disabled:opacity-50">
              {loading ? 'Creating...' : <><Sparkles className="w-4 h-4" /> Create & Generate Brand Kit</>}
            </button>
          )}
        </div>
      </motion.div>
    </DashboardLayout>
  );
}
