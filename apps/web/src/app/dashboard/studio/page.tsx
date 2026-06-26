'use client';

import { useEffect, useRef, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Type, Square, Image, Download, Undo, Redo, Layers,
  Lock, Unlock, Copy, Trash2, ZoomIn, ZoomOut,
} from 'lucide-react';
import { DashboardLayout, DashboardHeader } from '@/components/dashboard/layout';
import { FileUpload } from '@/components/upload/file-upload';

function StudioContent() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const searchParams = useSearchParams();
  const tournamentId = searchParams.get('tournament') || '';
  const [selectedTool, setSelectedTool] = useState('select');
  const [overlayImage, setOverlayImage] = useState<string | null>(null);
  const [layers, setLayers] = useState([
    { id: '1', name: 'Background', type: 'background', visible: true, locked: true },
    { id: '2', name: 'Tournament Title', type: 'text', visible: true, locked: false },
    { id: '3', name: 'Team Logo', type: 'image', visible: true, locked: false },
    { id: '4', name: 'Player Photo', type: 'image', visible: true, locked: false },
    { id: '5', name: 'Stats Text', type: 'text', visible: true, locked: false },
    { id: '6', name: 'Sponsor Bar', type: 'shape', visible: true, locked: false },
  ]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const gradient = ctx.createLinearGradient(0, 0, 1080, 1080);
    gradient.addColorStop(0, '#1a0533');
    gradient.addColorStop(0.5, '#4a1040');
    gradient.addColorStop(1, '#e91e8c');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1080, 1080);

    ctx.fillStyle = 'rgba(255,255,255,0.1)';
    for (let i = 0; i < 20; i++) {
      ctx.beginPath();
      ctx.arc(Math.random() * 1080, Math.random() * 1080, Math.random() * 3, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 64px Oswald, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('TOURNAMENT POSTER', 540, 120);

    ctx.fillStyle = '#e91e8c';
    ctx.fillRect(440, 140, 200, 4);

    ctx.fillStyle = 'rgba(255,255,255,0.15)';
    ctx.beginPath();
    ctx.roundRect(390, 250, 300, 380, 16);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.font = '18px Inter, sans-serif';
    ctx.fillText('Player Photo', 540, 450);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 48px Oswald, sans-serif';
    ctx.fillText('PLAYER NAME', 540, 700);

    ctx.fillStyle = '#ffd700';
    ctx.font = '32px Oswald, sans-serif';
    ctx.fillText('SOLD FOR ₹15,00,000', 540, 760);

    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    ctx.fillRect(0, 980, 1080, 100);
    ctx.fillStyle = 'rgba(255,255,255,0.3)';
    ctx.font = '14px Inter, sans-serif';
    ctx.fillText('Sponsor Logos', 540, 1030);

    if (overlayImage) {
      const img = new window.Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        ctx.drawImage(img, 390, 250, 300, 380);
      };
      img.src = overlayImage;
    }
  }, [overlayImage]);

  const tools = [
    { id: 'select', icon: Layers, label: 'Select' },
    { id: 'text', icon: Type, label: 'Text' },
    { id: 'shape', icon: Square, label: 'Shape' },
    { id: 'image', icon: Image, label: 'Image' },
  ];

  const toggleLayerLock = (id: string) => {
    setLayers(layers.map((l) => l.id === id ? { ...l, locked: !l.locked } : l));
  };

  const toggleLayerVisibility = (id: string) => {
    setLayers(layers.map((l) => l.id === id ? { ...l, visible: !l.visible } : l));
  };

  return (
    <div className="flex gap-4 h-[calc(100vh-12rem)]">
      <div className="w-14 glass rounded-xl flex flex-col items-center py-4 gap-2">
        {tools.map((tool) => (
          <button
            key={tool.id}
            onClick={() => setSelectedTool(tool.id)}
            className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
              selectedTool === tool.id ? 'bg-purple-500/30 text-purple-300' : 'text-muted-foreground hover:bg-white/5'
            }`}
            title={tool.label}
          >
            <tool.icon className="w-4 h-4" />
          </button>
        ))}
        <div className="flex-1" />
        <button className="w-10 h-10 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-white/5">
          <Undo className="w-4 h-4" />
        </button>
        <button className="w-10 h-10 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-white/5">
          <Redo className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 glass rounded-xl overflow-hidden flex flex-col">
        <div className="flex items-center justify-between px-4 py-2 border-b border-white/5">
          <div className="flex items-center gap-2">
            <button className="p-1.5 rounded hover:bg-white/5"><ZoomOut className="w-4 h-4" /></button>
            <span className="text-sm text-muted-foreground">75%</span>
            <button className="p-1.5 rounded hover:bg-white/5"><ZoomIn className="w-4 h-4" /></button>
          </div>
          <span className="text-sm text-muted-foreground">1080 x 1080</span>
          <button className="btn-primary text-xs py-1.5 px-3">
            <Download className="w-3 h-3" /> Export
          </button>
        </div>
        <div className="flex-1 flex items-center justify-center p-8 overflow-auto bg-[#0a0a0f]">
          <canvas
            ref={canvasRef}
            width={1080}
            height={1080}
            className="max-w-full max-h-full rounded-lg shadow-2xl"
            style={{ width: 'auto', height: 'auto', maxHeight: 'calc(100vh - 20rem)' }}
          />
        </div>
      </div>

      <div className="w-64 glass rounded-xl flex flex-col">
        <div className="p-4 border-b border-white/5">
          <h3 className="font-bold text-sm flex items-center gap-2">
            <Layers className="w-4 h-4" /> Layers
          </h3>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {[...layers].reverse().map((layer) => (
            <div
              key={layer.id}
              className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/5 text-sm group"
            >
              <button onClick={() => toggleLayerVisibility(layer.id)} className="text-muted-foreground">
                <div className={`w-2 h-2 rounded-full ${layer.visible ? 'bg-green-400' : 'bg-gray-600'}`} />
              </button>
              <span className={`flex-1 truncate ${!layer.visible ? 'opacity-40' : ''}`}>{layer.name}</span>
              <button onClick={() => toggleLayerLock(layer.id)} className="opacity-0 group-hover:opacity-100 transition-opacity">
                {layer.locked ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
              </button>
            </div>
          ))}
        </div>
        <div className="p-4 border-t border-white/5 space-y-2">
          {selectedTool === 'image' && tournamentId && (
            <div className="mb-3">
              <FileUpload
                tournamentId={tournamentId}
                category="template"
                label="Add image to canvas"
                onUploaded={(r) => setOverlayImage(r.url)}
              />
            </div>
          )}
          {!tournamentId && selectedTool === 'image' && (
            <p className="text-xs text-amber-400 mb-2">Open studio from a tournament to upload images.</p>
          )}
          <button className="btn-secondary w-full text-xs py-2"><Copy className="w-3 h-3" /> Duplicate</button>
          <button className="btn-secondary w-full text-xs py-2 text-red-400"><Trash2 className="w-3 h-3" /> Delete</button>
        </div>
      </div>
    </div>
  );
}

export default function StudioPage() {
  return (
    <DashboardLayout>
      <DashboardHeader title="Template Studio" subtitle="Canva-like editor for custom designs" />
      <Suspense fallback={<div>Loading...</div>}>
        <StudioContent />
      </Suspense>
    </DashboardLayout>
  );
}
