import OfferGrid from '@/component/layout/services/offerGrid';
import ServicesUnavailable from '@/component/layout/services/unavailable';
import Container from '@/component/ui/container';
import Rule from '@/component/ui/rule';
import SectionHeading from '@/component/ui/sectionHeading';
import { SECTION_TITLE_CLASS } from '@/component/ui/sectionHeading/titleClass';
import TextLink from '@/component/ui/textLink';
import Watermark from '@/component/ui/watermark';
import { offerContents } from '@/lib/catalog';
import { ServiceOffer } from '@/types/api/serviceOffer.type';
import { getTranslations } from 'next-intl/server';

type OffersProps = {
  locale: string;
  offers: ServiceOffer[] | null;
};

export default async function Offers({ locale, offers }: OffersProps) {
  const t = await getTranslations({ locale, namespace: 'home.offers' });
  const services = await getTranslations({ locale, namespace: 'services' });
  const nav = await getTranslations({ locale, namespace: 'shell.nav' });
  const contents = offerContents(offers ?? []);

  if (offers !== null && contents.length === 0) return null;

  return (
    <>
      <Rule />
      <section
        aria-labelledby="home-offers-title"
        className="relative overflow-hidden py-16 md:py-24"
      >
        <Watermark glyph={t('watermark')} />
        <Container className="relative flex flex-col gap-10">
          <SectionHeading
            id="home-offers-title" titleClassName={SECTION_TITLE_CLASS}
            eyebrow={`04 – ${nav('services')}`}
            lead={offers ? t('lead') : undefined}
          >
            {t('title')}
          </SectionHeading>
          {offers === null ? (
            <ServicesUnavailable locale={locale} />
          ) : (
            <>
              <OfferGrid locale={locale} contents={contents} summary />
              <p>
                <TextLink href="/services">{t('viewAll')}</TextLink>
              </p>
              {contents.some(({ offer }) => offer.isExample) ? (
                <p className="m-0 text-caption text-fg-muted">
                  {services('exampleNote')}
                </p>
              ) : null}
            </>
          )}
        </Container>
      </section>
    </>
  );
}
