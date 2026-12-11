import Introduction from '@/component/layout/introduction';
import { localizedAlternates } from '@/lib/seo';
import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return { alternates: localizedAlternates(locale, '/') };
}

export default function Home() {
  return <Introduction />;
}
