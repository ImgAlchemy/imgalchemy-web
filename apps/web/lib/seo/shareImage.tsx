import { type FormatId, getFormat } from '@imgalchemy/formats';
import { ImageResponse } from 'next/og';
import type { ReactNode } from 'react';

import { LOGO_SVG } from '@/lib/brand.ts';

/** The flask logo, inlined for the image renderer. */
const LOGO = `data:image/svg+xml;base64,${Buffer.from(LOGO_SVG).toString('base64')}`;

/** A format name in the color of the format. Every size follows the font size. */
export function FormatChip({
  format,
  label,
  size,
}: {
  format: FormatId;
  label: string;
  size: number;
}) {
  const { color } = getFormat(format);
  return (
    <div
      style={{
        display: 'flex',
        padding: `${(size * 7) / 24}px ${size / 2}px`,
        borderRadius: size / 3,
        background: `${color}26`,
        border: `4px solid ${color}`,
        color: '#18181b',
        fontSize: size,
        fontWeight: 700,
      }}
    >
      {label}
    </div>
  );
}

/** The logo and the name of the site. */
export function Brand({ size }: { size: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: size / 3 }}>
      {/* eslint-disable-next-line @next/next/no-img-element -- rendered by next/og, not a page */}
      <img src={LOGO} width={(size * 9) / 7} height={(size * 9) / 7} alt="" />
      <div style={{ display: 'flex', fontSize: size, fontWeight: 700, color: '#18181b' }}>
        ImgAlchemy
      </div>
    </div>
  );
}

/**
 * Open Graph image (spec §12.2), 1200×630. Only the logo and the format names, which are never
 * translated (spec §14.5): no text to translate inside an image (§14.4), so the same image serves
 * every language. Two rows, not a fragment: the renderer lays a fragment out as a single row.
 */
export function shareImage(top: ReactNode, bottom: ReactNode): ImageResponse {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 56,
        background: 'linear-gradient(135deg, #ffffff 0%, #f5f3ff 100%)',
      }}
    >
      {top}
      {bottom}
    </div>,
    { width: 1200, height: 630 },
  );
}
