import Illustration from '@/component/ui/illustration';
import type { IllustrationName, IllustrationSlot } from '@/lib/illustration';

type IllustrationFrameProps = {
  slot?: IllustrationSlot;
  name?: IllustrationName;
  label?: string;
  glyph?: string;
  className?: string;
};

export default function IllustrationFrame({
  slot = 'card',
  name,
  label,
  glyph,
  className = '',
}: IllustrationFrameProps) {
  return (
    <div
      className={`relative flex aspect-medallion w-full max-w-72 items-center justify-center overflow-hidden rounded-md border border-border bg-illustration-ground ${className}`}
    >
      <span aria-hidden="true" className="pattern pattern-lattice absolute inset-0" />
      {glyph ? (
        <span aria-hidden="true" lang="ko" data-glyph={glyph} className="watermark" />
      ) : null}
      <Illustration
        slot={slot}
        name={name}
        label={label}
        className="relative h-3/4 w-3/4 text-illustration-ink"
      />
    </div>
  );
}
