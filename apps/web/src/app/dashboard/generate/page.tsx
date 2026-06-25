'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Sparkles, Copy, Check } from 'lucide-react';
import { DashboardLayout, DashboardHeader } from '@/components/dashboard/layout';
import { POSTER_MODULES } from '@studio/shared';
import { api } from '@/lib/api';

function GenerateContent() {
  const searchParams = useSearchParams();
  const tournamentId = searchParams.get('tournament') || '';
  const [selectedModule, setSelectedModule] = useState('player_sold');
  const [selectedFormat, setSelectedFormat] = useState('instagram_feed');
  const [generating, setGenerating] = useState(false);
  const [poster, setPoster] = useState<Record<string, unknown> | null>(null);
  const [captions, setCaptions] = useState<Record<string, unknown> | null>(null);
  const [copied, setCopied] = useState(false);

  const categories = [...new Set(POSTER_MODULES.map((m) => m.category))];

  const handleGenerate = async () => {
    if (!tournamentId) {
      alert('Please select a tournament first');
      return;
    }
    setGenerating(true);
    try {
      const result = await api.graphics.generate({
        tournamentId,
        moduleType: selectedModule,
        format: selectedFormat,
      }) as Record<string, unknown>;
      setPoster(result);

      const caps = await api.captions.generate({
        posterId: result.id,
        moduleType: selectedModule,
        data: result.dataSnapshot || {},
      });
      setCaptions(caps as Record<string, unknown>);
    } catch (err) {
      console.error(err);
      alert('Generation failed. Is the API running?');
    } finally {
      setGenerating(false);
    }
  };

  const copyCaption = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      {!tournamentId && (
        <div className="glass-card mb-6 text-amber-400 text-sm">
          No tournament selected. Go to Dashboard and open a tournament first.
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-card">
            <h3 className="font-bold mb-4">Poster Module</h3>
            <div className="space-y-4 max-h-[400px] overflow-y-auto scrollbar-thin">
              {categories.map((cat) => (
                <div key={cat}>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2 capitalize">{cat}</p>
                  <div className="space-y-1">
                    {POSTER_MODULES.filter((m) => m.category === cat).map((mod) => (
                      <button
                        key={mod.type}
                        onClick={() => setSelectedModule(mod.type)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all flex items-center gap-2 ${
                          selectedModule === mod.type
                            ? 'bg-purple-500/20 text-purple-300'
                            : 'hover:bg-white/5 text-muted-foreground'
                        }`}
                      >
                        <span>{mod.icon}</span>
                        {mod.name}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card">
            <h3 className="font-bold mb-4">Format</h3>
            <div className="grid grid-cols-2 gap-2">
              {['instagram_feed', 'instagram_story', 'facebook', 'youtube_thumbnail', 'whatsapp_status', 'print_a4'].map((f) => (
                <button
                  key={f}
                  onClick={() => setSelectedFormat(f)}
                  className={`px-3 py-2 rounded-lg text-xs transition-all capitalize ${
                    selectedFormat === f ? 'bg-purple-500/20 text-purple-300' : 'glass hover:bg-white/5'
                  }`}
                >
                  {f.replace(/_/g, ' ')}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={generating || !tournamentId}
            className="btn-primary w-full disabled:opacity-50"
          >
            {generating ? 'Generating...' : <><Sparkles className="w-4 h-4" /> Generate Poster</>}
          </button>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card min-h-[400px] flex items-center justify-center">
            {poster?.imageUrl ? (
              <motion.img
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                src={String(poster.imageUrl)}
                alt="Generated poster"
                className="max-w-full max-h-[500px] rounded-xl shadow-2xl"
              />
            ) : (
              <div className="text-center text-muted-foreground">
                <Sparkles className="w-12 h-12 mx-auto mb-4 opacity-30" />
                <p>Select a module and click Generate</p>
              </div>
            )}
          </div>

          {captions && (
            <div className="glass-card">
              <h3 className="font-bold mb-4">AI Captions</h3>
              <div className="space-y-3">
                {['instagram', 'whatsapp', 'twitter', 'exciting', 'hindi'].map((platform) => (
                  <div key={platform} className="glass rounded-lg p-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-purple-400 uppercase font-medium">{platform}</span>
                      <button
                        onClick={() => copyCaption(String(captions[platform] || ''))}
                        className="text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      </button>
                    </div>
                    <p className="text-sm">{String(captions[platform] || '')}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default function GeneratePage() {
  return (
    <DashboardLayout>
      <DashboardHeader title="Generate Posters" subtitle="One-click professional sports graphics" />
      <Suspense fallback={<div className="text-muted-foreground">Loading...</div>}>
        <GenerateContent />
      </Suspense>
    </DashboardLayout>
  );
}
