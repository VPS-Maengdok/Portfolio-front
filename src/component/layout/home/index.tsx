import Rule from '@/component/ui/rule';
import { Curriculum } from '@/types/api/curriculum.type';
import { ServiceOffer } from '@/types/api/serviceOffer.type';
import { ProjectList } from '@/types/api/project.type';
import About from './about';
import FeaturedProjects from './featuredProjects';
import Hero from './hero';
import Offers from './offers';
import Positioning from './positioning';

type HomeProps = {
  locale: string;
  curriculum: Curriculum | null;
  projects: ProjectList[] | null;
  offers: ServiceOffer[] | null;
};

export default function Home({
  locale,
  curriculum,
  projects,
  offers,
}: HomeProps) {
  return (
    <>
      <Hero locale={locale} curriculum={curriculum} />
      <Rule />
      <About locale={locale} curriculum={curriculum} />
      <Rule />
      <Positioning locale={locale} />
      <Rule />
      <FeaturedProjects locale={locale} projects={projects} />
      <Offers locale={locale} offers={offers} />
    </>
  );
}
