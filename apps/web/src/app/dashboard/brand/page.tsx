'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { DashboardLayout, DashboardHeader } from '@/components/dashboard/layout';
import { THEME_PRESETS } from '@studio/shared';
import { api } from '@/lib/api';

function BrandContent() {
  const searchParams = useSearchParams();
  const tournamentId = searchParams.get('tournament') || '';
  const [brandKit, setBrandKit] = useState<Record<string, unknown> | null>(null);

  useEffect(() => {
    if (tournamentId) {
      api.branding.get(tournamentId)
        .then((data) => setBrandKit(data as Record<string, unknown>))
        .catch(() => setBrandKit(null));
    }
  }, [tournamentId]);

  if (!brandKit) {
    return (
      <div className="glass-card text-center py-12 text-muted-foreground">
        {tournamentId ? 'No brand kit found. Create a tournament first.' : 'Select a tournament to view its brand kit.'}
      </div>
    );
  }

  const colors = brandKit.colors as Record<string, unknown>;
  const typography = brandKit.typography as Record<string, unknown>;
  const effects = brandKit.effects as Record<string, unknown>;
  const components = brandKit.components as Record<string, unknown>;

  return (
    <div className="space-y-6">
      <div className="glass-card">
        <h3 className="font-bold text-lg mb-4">{String(brandKit.name)}</h3>
        <p className="text-muted-foreground mb-6">Style: <span className="text-foreground capitalize">{String(brandKit.style).replace(/_/g, ' ')}</span></p>

        <h4 className="font-semibold mb-3">Color Palette</h4>
        <div className="grid grid-cols-4 md:grid-cols-7 gap-3 mb-6">
          {Object.entries(colors).map(([key, value]) => {
            if (Array.isArray(value)) return null;
            return (
              <div key={key} className="text-center">
                <div
                  className="w-full aspect-square rounded-xl border border-white/10 mb-1"
                  style={{ background: String(value) }}
                />
                <span className="text-xs text-muted-foreground capitalize">{key}</span>
              </div>
            );
          })}
          {Array.isArray(colors.accent) && (colors.accent as string[]).map((c, i) => (
            <div key={`accent-${i}`} className="text-center">
              <div className="w-full aspect-square rounded-xl border border-white/10 mb-1" style={{ background: c }} />
              <span className="text-xs text-muted-foreground">Accent {i + 1}</span>
            </div>
          ))}
        </div>

        <h4 className="font-semibold mb-3">Typography</h4>
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <div className="glass rounded-lg p-4">
            <p className="text-xs text-muted-foreground mb-1">Heading</p>
            <p className="text-xl font-bold" style={{ fontFamily: String(typography.headingFont) }}>
              {String(typography.headingFont)}
            </p>
          </div>
          <div className="glass rounded-lg p-4">
            <p className="text-xs text-muted-foreground mb-1">Body</p>
            <p style={{ fontFamily: String(typography.bodyFont) }}>{String(typography.bodyFont)}</p>
          </div>
          <div className="glass rounded-lg p-4">
            <p className="text-xs text-muted-foreground mb-1">Accent</p>
            <p style={{ fontFamily: String(typography.accentFont) }}>{String(typography.accentFont)}</p>
          </div>
        </div>

        <h4 className="font-semibold mb-3">Effects & Components</h4>
        <div className="flex flex-wrap gap-2">
          {Object.entries(effects).map(([key, value]) => {
            if (typeof value === 'boolean') {
              return value ? (
                <span key={key} className="px-3 py-1 rounded-full text-xs glass capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
              ) : null;
            }
            return null;
          })}
          <span className="px-3 py-1 rounded-full text-xs glass">Card: {String(components.cardStyle)}</span>
          <span className="px-3 py-1 rounded-full text-xs glass">Frame: {String(components.frameStyle)}</span>
          <span className="px-3 py-1 rounded-full text-xs glass">Border: {String(components.borderStyle)}</span>
        </div>
      </div>

      <div className="glass-card">
        <h3 className="font-bold mb-4">Available Theme Presets</h3>
        <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
          {THEME_PRESETS.map((theme) => (
            <div key={theme.id} className="rounded-xl overflow-hidden">
              <div className="h-16" style={{ background: theme.preview }} />
              <div className="p-2 glass text-xs font-medium">{theme.name}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function BrandPage() {
  return (
    <DashboardLayout>
      <DashboardHeader title="Brand Kit" subtitle="Your tournament visual identity" />
      <Suspense fallback={<div>Loading...</div>}>
        <BrandContent />
      </Suspense>
    </DashboardLayout>
  );
}
