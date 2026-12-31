import Container from '@/component/ui/container';
import Rule from '@/component/ui/rule';
import SectionHeading from '@/component/ui/sectionHeading';
import { SECTION_TITLE_CLASS } from '@/component/ui/sectionHeading/titleClass';
import Watermark from '@/component/ui/watermark';
import { offerContents } from '@/lib/catalog';
import { ServiceOffer } from '@/types/api/serviceOffer.type';
import { ServiceOption } from '@/types/api/serviceOption.type';
import { getTranslations } from 'next-intl/server';
import ServicesCta from './cta';
import ServicesEmpty from './empty';
import ServicesFaq from './faq';
import OfferGrid from './offerGrid';
import Options from './options';
import Process from './process';
import ServicesUnavailable from './unavailable';

type ServicesProps = {
  locale: string;
  offers: ServiceOffer[] | null;
  options: ServiceOption[] | null;
};

export default async function Services({
  locale,
  offers,
  options,
}: ServicesProps) {
  const t = await getTranslations({ locale, namespace: 'services' });
  const nav = await getTranslations({ locale, namespace: 'shell.nav' });
  const contents = offerContents(offers ?? []);

  return (
    <>
      <section
        aria-labelledby="services-title"
        className="relative overflow-hidden py-16 md:py-24"
      >
        <Watermark glyph={t('watermark')} />
        <Container className="relative flex flex-col gap-6">
          <SectionHeading
            id="services-title" titleClassName={SECTION_TITLE_CLASS}
            level={1}
            eyebrow={`01 – ${nav('services')}`}
            lead={t('lead')}
          >
            {t('title')}
          </SectionHeading>
          <p className="m-0 max-w-[58ch] border-l-2 border-highlight pl-[0.8rem] text-[0.95rem] text-fg">
            {t('indicative')}
          </p>
          {offers === null ? (
            <>
              <h2 className="sr-only">{t('offersTitle')}</h2>
              <ServicesUnavailable locale={locale} />
            </>
          ) : contents.length === 0 ? (
            <>
              <h2 className="sr-only">{t('offersTitle')}</h2>
              <ServicesEmpty locale={locale} kind="offers" />
            </>
          ) : (
            <>
              <h2 className="sr-only">{t('offersTitle')}</h2>
              <OfferGrid locale={locale} contents={contents} />
              {contents.some(({ offer }) => offer.isExample) ? (
                <p className="m-0 text-caption text-fg-muted">
                  {t('exampleNote')}
                </p>
              ) : null}
            </>
          )}
        </Container>
      </section>
      <Options locale={locale} options={options} />
      <Rule />
      <Process locale={locale} />
      <Rule />
      <ServicesFaq locale={locale} />
      <Rule />
      <ServicesCta locale={locale} />
    </>
  );
}
