import {
  CONTRAST_PAIRS,
  THEME_TOKENS,
  contrastRatio,
  type ThemeName,
} from '@/lib/contrast.mjs';

type ContrastTableProps = {
  caption: string;
  headers: { pair: string; minimum: string; dark: string; light: string; status: string };
  pass: string;
  fail: string;
};

const THEMES: ThemeName[] = ['dark', 'light'];

export default function ContrastTable({
  caption,
  headers,
  pass,
  fail,
}: ContrastTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-caption">
        <caption className="pb-3 text-left text-fg-muted">{caption}</caption>
        <thead>
          <tr className="border-b border-border-strong">
            <th scope="col" className="py-2 pr-4 font-semibold">{headers.pair}</th>
            <th scope="col" className="py-2 pr-4 font-semibold">{headers.minimum}</th>
            <th scope="col" className="py-2 pr-4 font-semibold">{headers.dark}</th>
            <th scope="col" className="py-2 pr-4 font-semibold">{headers.light}</th>
            <th scope="col" className="py-2 font-semibold">{headers.status}</th>
          </tr>
        </thead>
        <tbody>
          {CONTRAST_PAIRS.map(([foreground, background, minimum]) => {
            const ratios = THEMES.map((theme) =>
              contrastRatio(
                THEME_TOKENS[theme][foreground],
                THEME_TOKENS[theme][background],
              ),
            );
            const passes = ratios.every((ratio) => ratio >= minimum);
            return (
              <tr key={`${foreground}-${background}`} className="border-b border-border">
                <th scope="row" className="py-2 pr-4 font-normal">
                  <code>{foreground}</code> / <code>{background}</code>
                </th>
                <td className="py-2 pr-4">{minimum}</td>
                {ratios.map((ratio, index) => (
                  <td key={THEMES[index]} className="py-2 pr-4 tabular-nums">
                    {ratio.toFixed(2)}
                  </td>
                ))}
                <td className="py-2">{passes ? pass : fail}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
