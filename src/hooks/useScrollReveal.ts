import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollReveal<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T>(null);

  useGSAP(() => {
    const el = ref.current;
    if (!el) return;

    const items = gsap.utils.toArray<HTMLElement>('[data-reveal]', el);

    items.forEach((item) => {
      const delay = parseFloat(item.dataset.revealDelay ?? '0');

      gsap.from(item, {
        opacity: 0,
        y: 36,
        duration: 0.65,
        delay,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: item,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
      });
    });
  }, { scope: ref });

  return ref;
}
