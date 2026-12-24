import { getTranslations } from 'next-intl/server';
import ResumeSection from './section';

type ResumeProfileProps = {
  locale: string;
};

export default async function ResumeProfile({ locale }: ResumeProfileProps) {
  const t = await getTranslations({ locale, namespace: 'resume' });
  const about = await getTranslations({ locale, namespace: 'home.about' });

  return (
    <ResumeSection id="profile" title={t('profile')}>
      <p className="max-w-[58ch] text-[1.12rem] text-fg-muted">
        {about('intro')}
      </p>
    </ResumeSection>
  );
}
