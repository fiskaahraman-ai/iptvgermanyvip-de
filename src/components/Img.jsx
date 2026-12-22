import manifest from '@/data/image-manifest.json';

// Responsives Bild: srcset aus den Build-Breiten, width/height gesetzt (kein CLS), lazy außer bei priority.
export default function Img({ name, alt, sizes = '(max-width: 800px) 92vw, 760px', priority = false, className }) {
  const m = manifest[name];
  if (!m) throw new Error(`Unbekanntes Bild ${name}`);
  const widths = m.widths || [m.width];
  const file = (w) => (m.widths ? `/img/${name}-${w}.webp` : `/img/${name}.webp`);
  const fb = widths[Math.min(1, widths.length - 1)];
  return (
    <img
      src={file(fb)}
      srcSet={m.widths ? widths.map((w) => `${file(w)} ${w}w`).join(', ') : undefined}
      sizes={m.widths ? sizes : undefined}
      width={m.width}
      height={m.height}
      alt={alt}
      className={className}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding={priority ? 'sync' : 'async'}
    />
  );
}
