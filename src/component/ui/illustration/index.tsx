import {
  ILLUSTRATION_SLOTS,
  ILLUSTRATION_SPRITE,
  type IllustrationName,
  type IllustrationSlot,
} from '@/lib/illustration';

type IllustrationProps = {
  slot?: IllustrationSlot;
  name?: IllustrationName;
  size?: number;
  label?: string;
  className?: string;
};

export default function Illustration({
  slot = 'card',
  name,
  size,
  label,
  className,
}: IllustrationProps) {
  const preset = ILLUSTRATION_SLOTS[slot];
  const resolved = name ?? preset.name;
  const dimension = size ?? preset.size;

  return (
    <svg
      viewBox="0 0 240 240"
      width={dimension}
      height={dimension}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      className={className}
    >
      <use href={`${ILLUSTRATION_SPRITE}#${resolved}`} />
    </svg>
  );
}
