'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Download, Share2 } from 'lucide-react';
import { DashboardLayout, DashboardHeader } from '@/components/dashboard/layout';
import { api } from '@/lib/api';

function GalleryContent() {
  const searchParams = useSearchParams();
  const tournamentId = searchParams.get('tournament') || '';
  const [posters, setPosters] = useState<Array<Record<string, unknown>>>([]);

  useEffect(() => {
    if (tournamentId) {
      api.graphics.byTournament(tournamentId)
        .then((data) => setPosters(data as Array<Record<string, unknown>>))
        .catch(() => setPosters([]));
    }
  }, [tournamentId]);

  const downloadPoster = (imageUrl: string, name: string) => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `${name}.png`;
    link.click();
  };

  return (
    <>
      {posters.length === 0 ? (
        <div className="glass-card text-center py-16">
          <Download className="w-12 h-12 text-purple-400 mx-auto mb-4 opacity-40" />
          <h3 className="text-xl font-bold mb-2">No posters yet</h3>
          <p className="text-muted-foreground">Generate posters from the Generate page or use Bulk Generate</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {posters.map((poster) => (
            <div key={String(poster.id)} className="glass rounded-xl overflow-hidden group">
              <div className="aspect-square relative">
                <img
                  src={String(poster.imageUrl)}
                  alt={String(poster.moduleType)}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button
                    onClick={() => downloadPoster(String(poster.imageUrl), String(poster.moduleType))}
                    className="p-2 rounded-lg glass hover:bg-white/10"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                  <button className="p-2 rounded-lg glass hover:bg-white/10">
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="p-3">
                <p className="text-sm font-medium capitalize">{String(poster.moduleType).replace(/_/g, ' ')}</p>
                <p className="text-xs text-muted-foreground capitalize">{String(poster.format).replace(/_/g, ' ')}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export default function GalleryPage() {
  return (
    <DashboardLayout>
      <DashboardHeader title="Gallery" subtitle="View and export your generated posters" />
      <Suspense fallback={<div>Loading...</div>}>
        <GalleryContent />
      </Suspense>
    </DashboardLayout>
  );
}
