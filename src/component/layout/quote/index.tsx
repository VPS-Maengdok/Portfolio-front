import Container from '@/component/ui/container';
import RetryButton from '@/component/ui/retryButton';
import SectionHeading from '@/component/ui/sectionHeading';
import { SECTION_TITLE_CLASS } from '@/component/ui/sectionHeading/titleClass';
import Watermark from '@/component/ui/watermark';
import { Link } from '@/i18n/navigation';
import { ServiceOption } from '@/types/api/serviceOption.type';
import { getTranslations } from 'next-intl/server';
import { buildQuoteCatalog } from './catalog';
import QuotePanel from './panel';
import QuoteWizard, { QuoteMode } from './wizard';

type QuoteProps = {
  locale: string;
  mode: QuoteMode | null;
  options: ServiceOption[] | null;
};

const CARD_CLASS =
  'flex flex-col gap-1 border border-border-strong p-4 text-fg no-underline transition-colors duration-fast ease-standard hover:border-fg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight motion-reduce:transition-none';

export default async function Quote({ locale, mode, options }: QuoteProps) {
  const t = await getTranslations({ locale, namespace: 'quote' });
  const nav = await getTranslations({ locale, namespace: 'shell.nav' });
  const catalog = mode === 'detailed' ? buildQuoteCatalog(options) : null;

  return (
    <section
      aria-labelledby="quote-title"
      className="relative overflow-hidden bg-surface py-16 md:py-24"
    >
      <Watermark glyph={t('watermark')} />
      <Container className="relative flex flex-col gap-6">
        <SectionHeading
          id="quote-title"
          titleClassName={SECTION_TITLE_CLASS}
          level={1}
          eyebrow={`01 – ${nav('quote')}`}
          lead={<span className="block max-w-[58ch]">{t('lead')}</span>}
        >
          {t('title')}
        </SectionHeading>
        <p className="m-0 max-w-[58ch] border-s-2 border-highlight ps-3 text-control text-fg">
          {t('indicative')}
        </p>
        {mode === null ? (
          <QuotePanel>
            <h2
              id="quote-entry-title"
              className="m-0 mb-4 font-display text-[1.5rem] leading-[1.1] [&:lang(ko)]:leading-[1.3]"
            >
              {t('entryLabel')}
            </h2>
            <nav aria-labelledby="quote-entry-title">
              <ul
                role="list"
                className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2"
              >
                <li className="flex">
                  <Link
                    href="/quote?type=question"
                    className={`${CARD_CLASS} w-full`}
                  >
                    <span className="font-display text-[1.5rem] leading-[1.1] [&:lang(ko)]:leading-[1.3]">
                      {t('entryQuestionTitle')}
                    </span>
                    <span className="text-fg-muted">
                      {t('entryQuestionText')}
                    </span>
                  </Link>
                </li>
                <li className="flex">
                  <Link
                    href="/quote?type=estimate"
                    className={`${CARD_CLASS} w-full`}
                  >
                    <span className="font-display text-[1.5rem] leading-[1.1] [&:lang(ko)]:leading-[1.3]">
                      {t('entryEstimateTitle')}
                    </span>
                    <span className="text-fg-muted">
                      {t('entryEstimateText')}
                    </span>
                  </Link>
                </li>
              </ul>
            </nav>
          </QuotePanel>
        ) : mode === 'detailed' && catalog === null ? (
          <div
            role="status"
            className="flex max-w-prose flex-col items-start gap-3 border border-border border-s-4 border-s-accent bg-surface-raised p-6"
          >
            <h2 className="m-0 font-display text-[1.5rem] leading-[1.1] [&:lang(ko)]:leading-[1.3]">
              {t('unavailableTitle')}
            </h2>
            <p className="m-0">{t('catalogUnavailableText')}</p>
            <RetryButton label={t('retry')} />
          </div>
        ) : (
          <QuotePanel>
            <QuoteWizard key={mode} mode={mode} catalog={catalog} />
          </QuotePanel>
        )}
      </Container>
    </section>
  );
}
