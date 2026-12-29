import Image from 'next/image';
import { normalizeList } from '@/app/utils/normalizer/list.normalizer';
import Container from '@/component/ui/container';
import Rule from '@/component/ui/rule';
import { safeHref } from '@/app/utils/url/safeHref.mjs';
import { Picture } from '@/types/api/picture.type';

type GalleryProps = {
  title: string;
  pictures: Picture[] | Picture | null | undefined;
};

const FALLBACK_WIDTH = 1600;
const FALLBACK_HEIGHT = 1000;

export default function Gallery({ title, pictures }: GalleryProps) {
  const items =
    normalizeList(pictures).flatMap((picture) => {
      const src = safeHref(picture.url);
      return src
        ? [
            {
              id: picture.id,
              src,
              alt: picture.alt?.trim() ?? '',
              width: picture.width && picture.width > 0 ? picture.width : FALLBACK_WIDTH,
              height:
                picture.height && picture.height > 0 ? picture.height : FALLBACK_HEIGHT,
            },
          ]
        : [];
    });

  if (items.length === 0) return null;

  return (
    <>
      <Rule />
      <section aria-labelledby="project-gallery-title" className="relative">
        <Container className="py-12 md:py-16">
          <h2
            id="project-gallery-title"
            className="mb-6 font-display text-heading-2"
          >
            {title}
          </h2>
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,18rem),1fr))] gap-[1.2rem]">
            {items.map((item) => (
              <li key={item.id}>
                <figure className="m-0">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    unoptimized
                    className="h-auto w-full border border-border"
                  />
                </figure>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
