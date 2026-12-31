import { OfferContent } from '@/lib/catalog';
import OfferCard from './offerCard';

type OfferGridProps = {
  locale: string;
  contents: OfferContent[];
  summary?: boolean;
};

export default function OfferGrid({
  locale,
  contents,
  summary = false,
}: OfferGridProps) {
  return (
    <ul
      role="list"
      className="m-0 grid list-none grid-cols-1 gap-6 p-0 pt-3 steps-two:grid-cols-2 steps-five:grid-cols-3"
    >
      {contents.map((content) => (
        <li key={content.offer.id} className="flex flex-col">
          <OfferCard locale={locale} content={content} summary={summary} />
        </li>
      ))}
    </ul>
  );
}
