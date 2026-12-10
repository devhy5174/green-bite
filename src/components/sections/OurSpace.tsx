import { IMAGES } from '../../data/images';
import { CONTENT } from '../../data/content';
import ImageWithFallback from '../ui/ImageWithFallback';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const c = CONTENT.ourSpace;

export default function OurSpace() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section ref={ref} id="space" className="py-10 lg:py-12 bg-surface">
      <div className="page-container">

        <header className="mb-8 lg:mb-8">
          <span data-reveal className="font-script text-2xl text-accent block">
            {c.eyebrow}
          </span>
          <h2 data-reveal data-reveal-delay="0.08" className="mt-1 font-display font-black text-primary text-3xl sm:text-4xl lg:text-5xl">
            {c.headline}
          </h2>
        </header>

        <div className="
          grid gap-4
          grid-cols-1
          md:grid-cols-2 md:gap-5
          lg:grid-cols-3 lg:grid-rows-2 lg:gap-4 lg:h-[440px]
        ">
          <div data-reveal className="
            relative overflow-hidden rounded-card bg-border
            aspect-[4/3]
            md:col-span-2 md:aspect-[16/9]
            lg:col-span-2 lg:row-span-2 lg:aspect-auto
          ">
            <ImageWithFallback
              src={IMAGES.space.main.src}
              alt={IMAGES.space.main.alt}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          <div data-reveal data-reveal-delay="0.1" className="
            relative overflow-hidden rounded-card bg-border
            aspect-[4/3]
            lg:aspect-auto
          ">
            <ImageWithFallback
              src={IMAGES.space.sub1.src}
              alt={IMAGES.space.sub1.alt}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          <div data-reveal data-reveal-delay="0.18" className="
            relative overflow-hidden rounded-card bg-border
            aspect-[4/3]
            lg:aspect-auto
          ">
            <ImageWithFallback
              src={IMAGES.space.sub2.src}
              alt={IMAGES.space.sub2.alt}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
