import type { BrandKitInput } from '@studio/shared';
import { generateBrandKit } from './presets';

export { generateBrandKit };

export function regenerateBrandKit(
  input: BrandKitInput,
  tournamentId: string,
  overrides?: Partial<BrandKitInput>,
): ReturnType<typeof generateBrandKit> {
  return generateBrandKit({ ...input, ...overrides }, tournamentId);
}
