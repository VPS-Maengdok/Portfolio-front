import ExampleBadge from '@/component/ui/exampleBadge';
import { formatEuros, OfferContent } from '@/lib/catalog';
import { getTranslations } from 'next-intl/server';

type OfferCardProps = {
  locale: string;
  content: OfferContent;
  summary?: boolean;
};

export default async function OfferCard({
  locale,
  content,
  summary = false,
}: OfferCardProps) {
  const t = await getTranslations({ locale, namespace: 'services' });
  const { offer, label, items } = content;
  const amount = formatEuros(locale, offer.priceFrom);
  const price = t('from', {
    price: offer.period === 'month' ? t('perMonth', { price: amount }) : amount,
  });
  const highlighted = offer.isHighlighted;

  return (
    <article
      className={`relative border p-8 ${
        highlighted ? 'border-highlight bg-surface' : 'border-border'
      }`}
    >
      <h3 className="font-display text-[1.8rem] leading-[1.1] [&:lang(ko)]:leading-[1.3]">{label}</h3>
      <p className="mt-[0.3rem] mb-4 font-display text-[1.15rem] font-medium text-accent">
        {price}
        {offer.isExample ? <ExampleBadge label={t('example')} /> : null}
      </p>
      {summary ? (
        items[0] ? <p className="m-0 text-fg-muted">{items[0]}</p> : null
      ) : items.length > 0 ? (
        <ul className="m-0 list-disc pl-[1.1rem] text-fg-muted marker:text-highlight">
          {items.map((item, index) => (
            <li key={index} className="my-[0.3rem]">
              {item}
            </li>
          ))}
        </ul>
      ) : null}
      {highlighted ? (
        <span className="absolute -top-3 left-6 bg-highlight px-[0.7rem] py-[0.1rem] text-[0.72rem] tracking-[0.08em] text-canvas">
          {t('badge')}
        </span>
      ) : null}
    </article>
  );
}
