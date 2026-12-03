import { compressToEncodedURIComponent, decompressFromEncodedURIComponent } from 'lz-string';
import type { BoardSize, PlacedBrick } from '../types/brick';

interface CompactSharePayload {
  s: BoardSize;
  b: [string, number, number, number, 0 | 1 | 2 | 3, string, 0 | 1][];
}

/** 현재 작품을 짧은 공유 URL(#share=...)로 압축 인코딩 */
export function buildShareUrl(bricks: PlacedBrick[], boardSize: BoardSize): string {
  const payload: CompactSharePayload = {
    s: boardSize,
    b: bricks.map((br) => [
      br.typeId,
      br.x,
      br.y,
      br.z,
      br.rotation,
      br.color,
      br.isTransparent ? 1 : 0,
    ]),
  };
  const compressed = compressToEncodedURIComponent(JSON.stringify(payload));
  const base = `${window.location.origin}${window.location.pathname}`;
  return `${base}#share=${compressed}`;
}

/** URL 해시(#share=...)에서 공유된 작품을 복원 */
export function parseShareHash(hash: string): { bricks: PlacedBrick[]; boardSize: BoardSize } | null {
  if (!hash || !hash.startsWith('#share=')) return null;
  try {
    const encoded = hash.slice('#share='.length);
    const json = decompressFromEncodedURIComponent(encoded);
    if (!json) return null;
    const parsed = JSON.parse(json) as CompactSharePayload;
    if (!Array.isArray(parsed.b)) return null;

    const validSizes: BoardSize[] = [16, 24, 32, 48, 64];
    const boardSize: BoardSize = validSizes.includes(parsed.s) ? parsed.s : 16;

    const bricks: PlacedBrick[] = parsed.b.map((tuple, idx) => ({
      id: `shared_${Date.now()}_${idx}`,
      typeId: String(tuple[0]),
      x: Number(tuple[1]) || 0,
      y: Number(tuple[2]) || 0,
      z: Number(tuple[3]) || 0,
      rotation: (tuple[4] === 1 || tuple[4] === 2 || tuple[4] === 3 ? tuple[4] : 0) as 0 | 1 | 2 | 3,
      color: String(tuple[5] || '#E3000B'),
      isTransparent: tuple[6] === 1,
    }));

    return { bricks, boardSize };
  } catch {
    return null;
  }
}
