import { openAsBlob } from 'node:fs';

import { convert } from 'imgalchemy';
import { mergePdfs } from 'imgalchemy/tools';

/** A PDF of `pages` times the same photo, each page being one point per pixel. */
export async function pdfOf(
  pages: number,
  size: { width: number; height: number } = { width: 64, height: 48 },
): Promise<Buffer> {
  const { blob } = await convert(await openAsBlob('e2e/fixtures/photo-gps.jpg'), 'pdf', {
    resize: { ...size, fit: 'fill' },
  });
  const page = new Uint8Array(await blob.arrayBuffer());
  const merged = mergePdfs(Array.from({ length: pages }, () => page));
  if (!merged) throw new Error('not a PDF of the library');
  return Buffer.from(merged);
}
