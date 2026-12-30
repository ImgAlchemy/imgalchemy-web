import { PAIRS, findPair } from '@/lib/seo/pairs.ts';
import { Brand, FormatChip, shareImage } from '@/lib/seo/shareImage.tsx';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return PAIRS.map((p) => ({ pair: p.slug }));
}

/** Open Graph image of a pair page. */
export async function GET(_request: Request, { params }: { params: Promise<{ pair: string }> }) {
  const pair = findPair((await params).pair);
  if (!pair) return new Response('Not found', { status: 404 });
  return shareImage(
    <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
      <FormatChip format={pair.from} label={pair.fromLabel} size={96} />
      <div style={{ display: 'flex', fontSize: 96, color: '#6d28d9' }}>→</div>
      <FormatChip format={pair.to} label={pair.toLabel} size={96} />
    </div>,
    <Brand size={56} />,
  );
}
