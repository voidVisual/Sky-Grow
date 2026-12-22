'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export function ScrollStack({ children, className = '', pinSection = false, onActiveChange, ...props }) {
  const stackRef = useRef(null);
  const activeChangeRef = useRef(onActiveChange);
  activeChangeRef.current = onActiveChange;

  useIsoLayoutEffect(() => {
    const stack = stackRef.current;
    if (!stack) return undefined;
    const cards = Array.from(stack.querySelectorAll('.scroll-stack-item'));
    if (cards.length < 2) return undefined;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const usePinnedSequence = pinSection && !reduceMotion && window.innerWidth > 760;
    if (reduceMotion) return undefined;

    const section = stack.closest('.expertise');
    if (usePinnedSequence && !section) return undefined;
    if (usePinnedSequence) stack.classList.add('scroll-stack-pinned');
    let currentIndex = -1;
    const syncActiveService = (trigger) => {
      const index = Math.min(cards.length - 1, Math.round(trigger.progress * (cards.length - 1)));
      if (index === currentIndex) return;
      currentIndex = index;
      const nextId = cards[index]?.dataset.serviceId;
      if (nextId) activeChangeRef.current?.(nextId);
    };
    const context = gsap.context(() => {
      if (usePinnedSequence) {
        gsap.set(cards, { autoAlpha: 1, yPercent: 100, scale: 1, filter: 'brightness(1)' });
        gsap.set(cards[0], { autoAlpha: 1, yPercent: 0, y: 0, scale: 1 });
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${Math.round((cards.length - 1) * window.innerHeight * 0.72)}`,
            pin: section,
            pinType: 'fixed',
            pinSpacing: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: syncActiveService,
            onRefresh: syncActiveService,
          },
        });
        cards.slice(1).forEach((card, index) => {
          const previous = cards[index];
          timeline.to(card, { yPercent: 0, y: 0, scale: 1, filter: 'brightness(1)', duration: 0.72, ease: 'power3.out' }, index);
          timeline.to(previous, { autoAlpha: 0, scale: 0.965, y: -12, filter: 'brightness(.62)', duration: 0.48, ease: 'power2.in' }, index + 0.24);
        });
      } else {
        cards.slice(1).forEach((card, index) => {
          const previous = cards[index];
          gsap.fromTo(previous, { scale: 1, y: 0, filter: 'brightness(1)' }, {
            scale: 0.94,
            y: -18,
            filter: 'brightness(.76)',
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top 82%',
              end: 'top 18%',
              scrub: 0.7,
              invalidateOnRefresh: true,
            },
          });
        });
      }
    }, stack);
    const refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(refreshFrame);
      context.revert();
      stack.classList.remove('scroll-stack-pinned');
    };
  }, [pinSection]);

  return <div ref={stackRef} className={`scroll-stack ${className}`} {...props}>{children}</div>;
}

export function ScrollStackItem({ children, className = '', ...props }) {
  return <article className={`scroll-stack-item ${className}`} {...props}>{children}</article>;
}
