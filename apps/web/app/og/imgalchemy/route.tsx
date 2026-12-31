import type { FormatId } from '@imgalchemy/formats';

import { Brand, FormatChip, shareImage } from '@/lib/seo/shareImage.tsx';

export const dynamic = 'force-static';

const FORMATS: ReadonlyArray<[FormatId, string]> = [
  ['heic', 'HEIC'],
  ['webp', 'WebP'],
  ['avif', 'AVIF'],
  ['png', 'PNG'],
  ['jpg', 'JPG'],
  ['pdf', 'PDF'],
];

/** Open Graph image of the pages without their own one: home, tools, hubs and format guides. */
export function GET() {
  return shareImage(
    <Brand size={112} />,
    <div style={{ display: 'flex', gap: 20 }}>
      {FORMATS.map(([format, label]) => (
        <FormatChip key={format} format={format} label={label} size={48} />
      ))}
    </div>,
  );
}
