type PlainTextProps = {
  text: string | null | undefined;
  className?: string;
  paragraphClassName?: string;
};

export const splitParagraphs = (text: string | null | undefined): string[] =>
  (text ?? '')
    .replace(/\r\n?/g, '\n')
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter((paragraph) => paragraph.length > 0);

export default function PlainText({
  text,
  className,
  paragraphClassName = '',
}: PlainTextProps) {
  const paragraphs = splitParagraphs(text);

  if (paragraphs.length === 0) return null;

  return (
    <div className={className}>
      {paragraphs.map((paragraph, index) => (
        <p
          key={`${index}-${paragraph.slice(0, 16)}`}
          className={`whitespace-pre-line ${paragraphClassName}`.trim()}
        >
          {paragraph}
        </p>
      ))}
    </div>
  );
}
