'use client';

import { useCallback, useRef, useState } from 'react';
import { Upload, X, Loader2, Image as ImageIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export type UploadCategory =
  | 'tournament_logo'
  | 'team_logo'
  | 'player_photo'
  | 'sponsor_logo'
  | 'template'
  | 'reference_poster'
  | 'general';

interface FileUploadProps {
  tournamentId: string;
  category: UploadCategory;
  entityId?: string;
  label?: string;
  hint?: string;
  currentUrl?: string;
  onUploaded?: (result: { url: string; filename: string }) => void;
  className?: string;
  accept?: string;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export function FileUpload({
  tournamentId,
  category,
  entityId,
  label = 'Upload Image',
  hint = 'JPEG, PNG, WebP, GIF, SVG — max 10MB',
  currentUrl,
  onUploaded,
  className,
  accept = 'image/jpeg,image/png,image/webp,image/gif,image/svg+xml',
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(currentUrl || null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const upload = useCallback(async (file: File) => {
    setError(null);
    setUploading(true);

    const formData = new FormData();
    formData.append('file', file);
    formData.append('category', category);
    formData.append('tournamentId', tournamentId);
    if (entityId) formData.append('entityId', entityId);

    try {
      const res = await fetch(`${API_URL}/api/assets/upload`, {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || `Upload failed (${res.status})`);
      }

      const result = await res.json();
      setPreview(result.url);
      onUploaded?.(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  }, [category, tournamentId, entityId, onUploaded]);

  const handleFiles = (files: FileList | null) => {
    const file = files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please select an image file');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('File must be under 10MB');
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);
    upload(file);
  };

  const clearPreview = () => {
    setPreview(null);
    setError(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className={cn('space-y-2', className)}>
      {label && <p className="text-sm font-medium">{label}</p>}

      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          handleFiles(e.dataTransfer.files);
        }}
        onClick={() => !uploading && inputRef.current?.click()}
        className={cn(
          'relative rounded-xl border-2 border-dashed transition-all cursor-pointer overflow-hidden',
          dragOver ? 'border-purple-500 bg-purple-500/10' : 'border-white/15 hover:border-purple-500/50 hover:bg-white/5',
          uploading && 'pointer-events-none opacity-70',
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />

        {preview ? (
          <div className="relative aspect-video max-h-48">
            <img src={preview} alt="Preview" className="w-full h-full object-contain bg-black/20" />
            {!uploading && (
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); clearPreview(); }}
                className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/60 hover:bg-black/80 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            {uploading && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                <Loader2 className="w-8 h-8 animate-spin text-purple-400" />
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-10 px-4 text-center">
            {uploading ? (
              <Loader2 className="w-10 h-10 animate-spin text-purple-400 mb-3" />
            ) : (
              <Upload className="w-10 h-10 text-muted-foreground mb-3" />
            )}
            <p className="text-sm font-medium">
              {uploading ? 'Uploading...' : 'Click or drag image here'}
            </p>
            <p className="text-xs text-muted-foreground mt-1">{hint}</p>
          </div>
        )}
      </div>

      {error && <p className="text-sm text-red-400">{error}</p>}
    </div>
  );
}

export function ImageThumb({ url, alt, className }: { url?: string; alt: string; className?: string }) {
  if (!url) {
    return (
      <div className={cn('flex items-center justify-center bg-white/5 rounded-lg', className)}>
        <ImageIcon className="w-6 h-6 text-muted-foreground opacity-40" />
      </div>
    );
  }
  return <img src={url} alt={alt} className={cn('object-cover rounded-lg', className)} />;
}
