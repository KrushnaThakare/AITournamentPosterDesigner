import { readFileSync, existsSync } from 'fs';
import { join } from 'path';

const mimeFromExt: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
};

export async function resolveImageToDataUri(url: string): Promise<string | null> {
  if (!url || url.trim() === '') return null;

  try {
    if (url.startsWith('data:')) return url;

    if (url.startsWith('http://') || url.startsWith('https://')) {
      const response = await fetch(url);
      if (!response.ok) return null;
      const buffer = Buffer.from(await response.arrayBuffer());
      const contentType = response.headers.get('content-type') || 'image/png';
      return `data:${contentType};base64,${buffer.toString('base64')}`;
    }

    // Local path fallback: /uploads/tournamentId/category/file.png
    const uploadsMatch = url.match(/\/uploads\/(.+)$/);
    if (uploadsMatch) {
      const localPath = join(process.cwd(), 'uploads', uploadsMatch[1]);
      if (existsSync(localPath)) {
        const buffer = readFileSync(localPath);
        const ext = localPath.slice(localPath.lastIndexOf('.'));
        const mime = mimeFromExt[ext.toLowerCase()] || 'image/png';
        return `data:${mime};base64,${buffer.toString('base64')}`;
      }
    }

    return null;
  } catch {
    return null;
  }
}

export async function resolveImagesFromData(
  data: Record<string, unknown>,
): Promise<Record<string, string>> {
  const resolved: Record<string, string> = {};
  const paths = [
    ['tournament.logoUrl', (data.tournament as Record<string, unknown>)?.logoUrl],
    ['team.logoUrl', (data.team as Record<string, unknown>)?.logoUrl],
    ['teamA.logoUrl', (data.teamA as Record<string, unknown>)?.logoUrl],
    ['teamB.logoUrl', (data.teamB as Record<string, unknown>)?.logoUrl],
    ['player.photoUrl', (data.player as Record<string, unknown>)?.photoUrl],
    ['captain.photoUrl', (data.captain as Record<string, unknown>)?.photoUrl],
    ['sponsor.logoUrl', (data.sponsor as Record<string, unknown>)?.logoUrl],
  ];

  for (const [key, url] of paths) {
    if (typeof url === 'string' && url) {
      const dataUri = await resolveImageToDataUri(url);
      if (dataUri) resolved[key as string] = dataUri;
    }
  }

  return resolved;
}
