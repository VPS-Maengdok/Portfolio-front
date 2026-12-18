type WatermarkProps = {
  glyph: string;
  className?: string;
};

export default function Watermark({ glyph, className = '' }: WatermarkProps) {
  return (
    <span
      aria-hidden="true"
      lang="ko"
      data-glyph={glyph}
      className={`watermark-corner ${className}`}
    />
  );
}
