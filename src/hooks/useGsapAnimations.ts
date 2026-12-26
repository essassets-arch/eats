import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { CustomEase } from 'gsap/CustomEase';

gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);

const PAGE_LOAD_EXTRA_DELAY = 0.06;

function numAttr(el: Element, name: string, fallback: number): number {
  const v = parseFloat(el.getAttribute(name) ?? '');
  return Number.isFinite(v) ? v : fallback;
}

function strAttr(el: Element, name: string, fallback: string): string {
  const v = el.getAttribute(name);
  return v != null && v !== '' ? v : fallback;
}

function computePageLoadDelay(el: Element, baseDelay: number): number {
  if (!el.hasAttribute('page-load')) return baseDelay;
  const override = parseFloat(el.getAttribute('page-load-delay') ?? '');
  const extra = Number.isFinite(override) ? override : PAGE_LOAD_EXTRA_DELAY;
  return baseDelay + extra;
}

function getStaggerKids(el: Element): NodeListOf<Element> {
  const custom = el.getAttribute('child-selector');
  if (custom) return el.querySelectorAll(custom);
  if (el.hasAttribute('stagger')) return el.querySelectorAll(':scope > *');
  return el.querySelectorAll('.stag, [stag], .child');
}

export interface GsapPageOptions {
  enableCanFloat?: boolean;
  enableIntroHoverStack?: boolean;
  enableFlavorSliderSplash?: boolean;
}

/**
 * Mirrors Stone Sip Roasters' Master GSAP engine inside a clean React lifecycle
 * using gsap.context() so every ScrollTrigger, SplitText, and hover listener
 * cleans up deterministically on route navigation.
 */
export function useGsapAnimations(routeKey: string, options: GsapPageOptions = {}) {
  const {
    enableCanFloat = false,
    enableIntroHoverStack = false,
    enableFlavorSliderSplash = false,
  } = options;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const cleanups: Array<() => void> = [];
    const splits: SplitText[] = [];

    const ctx = gsap.context(() => {
      ScrollTrigger.config({ ignoreMobileResize: true });
      const defaultStart = 'top 92%';

      // 1) Words Slide Up ([words-slide-up][text-split])
      const wordEls = gsap.utils.toArray<HTMLElement>('[words-slide-up][text-split]');
      wordEls.forEach((el) => {
        gsap.set(el, { visibility: 'visible' });
        const split = new SplitText(el, { type: 'words', wordsClass: 'word' });
        splits.push(split);
        const words = split.words;
        if (!words || !words.length) return;

        const duration = numAttr(el, 'duration', 0.6);
        const baseDelay = numAttr(el, 'delay', 0);
        const ease = strAttr(el, 'ease', 'back.out(2)');
        const start = strAttr(el, 'start', defaultStart);
        const stagger = numAttr(el, 'word-stagger', numAttr(el, 'stagger', 0.08));

        gsap.set(words, { autoAlpha: 0, yPercent: 100 });

        const playWords = () => {
          gsap.to(words, {
            autoAlpha: 1,
            yPercent: 0,
            duration,
            ease,
            stagger,
            delay: computePageLoadDelay(el, baseDelay),
            overwrite: 'auto',
            clearProps: 'transform',
          });
        };

        if (el.hasAttribute('page-load')) {
          playWords();
        } else {
          ScrollTrigger.create({
            trigger: el,
            start,
            once: true,
            invalidateOnRefresh: true,
            onEnter: playWords,
          });
        }
      });

      // 2) Basic block animations ([fade-up], [scale-up], [slide-up], [slide-up-fast], [scale-bounce], [blur-in], [slide-in-right])
      const blockEls = gsap.utils.toArray<HTMLElement>(
        '[fade-up], [scale-up], [slide-up], [slide-up-fast], [scale-bounce], [blur-in], [slide-in-right]'
      );

      blockEls.forEach((el) => {
        if (el.hasAttribute('words-slide-up')) return;

        const start = strAttr(el, 'start', defaultStart);
        const baseDelay = numAttr(el, 'delay', 0);
        const stagger = numAttr(el, 'stagger', 0.1);

        const isSlideFast = el.hasAttribute('slide-up-fast');
        const isScaleBounce = el.hasAttribute('scale-bounce');
        const isBlurIn = el.hasAttribute('blur-in');
        const isSlideRight = el.hasAttribute('slide-in-right');

        const durationDefault = el.hasAttribute('scale-up') ? 0.8 : 0.6;
        const duration = numAttr(
          el,
          'duration',
          isScaleBounce ? 0.55 : isSlideFast ? 0.3 : isBlurIn ? 0.6 : durationDefault
        );

        const ease = strAttr(
          el,
          'ease',
          isScaleBounce
            ? 'back.out(1.7)'
            : el.hasAttribute('slide-up') || isSlideFast || isSlideRight
              ? 'power3.out'
              : 'power2.out'
        );

        const distance = numAttr(el, 'distance', 30);
        const fromScale = numAttr(el, 'from-scale', 0.6);
        const fromY = numAttr(el, 'from-y', isSlideFast ? 60 : Math.min(window.innerHeight * 0.45, 360));
        const bounceFrom = numAttr(el, 'bounce-from', 0);
        const blurAmount = numAttr(el, 'blur', 20);

        const kids = getStaggerKids(el);
        const targets = kids.length ? Array.from(kids) : [el];

        gsap.set(targets, { visibility: 'visible' });
        if (el.hasAttribute('fade-up')) gsap.set(targets, { autoAlpha: 0, y: distance });
        if (el.hasAttribute('scale-up')) gsap.set(targets, { autoAlpha: 0, scale: fromScale });
        if (el.hasAttribute('slide-up') || isSlideFast) gsap.set(targets, { autoAlpha: 0, y: fromY });
        if (isSlideRight) gsap.set(targets, { autoAlpha: 0, x: 80 });
        if (isScaleBounce) {
          gsap.set(targets, { autoAlpha: 0, scale: bounceFrom, transformOrigin: '50% 50%' });
        }
        if (isBlurIn) gsap.set(targets, { autoAlpha: 0, filter: `blur(${blurAmount}px)` });

        const vars: gsap.TweenVars = {
          duration,
          ease,
          delay: computePageLoadDelay(el, baseDelay),
          overwrite: 'auto',
        };

        if (el.hasAttribute('fade-up')) {
          vars.autoAlpha = 1;
          vars.y = 0;
          vars.clearProps = 'transform';
        }
        if (el.hasAttribute('scale-up')) {
          vars.autoAlpha = 1;
          vars.scale = 1;
          vars.clearProps = 'transform';
        }
        if (el.hasAttribute('slide-up') || isSlideFast) {
          vars.autoAlpha = 1;
          vars.y = 0;
          vars.clearProps = 'transform';
        }
        if (isSlideRight) {
          vars.autoAlpha = 1;
          vars.x = 0;
          vars.clearProps = 'transform';
        }
        if (isScaleBounce) {
          vars.autoAlpha = 1;
          vars.scale = 1;
          vars.clearProps = 'transform';
        }
        if (isBlurIn) {
          vars.autoAlpha = 1;
          vars.filter = 'blur(0px)';
          vars.onComplete = () => {
            gsap.set(targets, { clearProps: 'filter' });
          };
        }
        if (targets.length > 1) vars.stagger = stagger;

        if (el.hasAttribute('page-load')) {
          gsap.to(targets, vars);
          return;
        }

        vars.scrollTrigger = {
          trigger: el,
          start,
          once: true,
          invalidateOnRefresh: true,
        };
        gsap.to(targets, vars);
      });

      // 3) Global Primary Button Hover (.main-button-animation)
      const mainButtons = gsap.utils.toArray<HTMLElement>('.main-button-animation');
      mainButtons.forEach((buttonElement) => {
        const circleOne = buttonElement.querySelector('.circle-container._01');
        const circleOneArrow = buttonElement.querySelector('.angled-arrow._01');
        const buttonMainHolder = buttonElement.querySelector('.button-main-holder');
        const circleTwo = buttonElement.querySelector('.circle-container._02');
        const circleTwoArrow = buttonElement.querySelector('.angled-arrow._02');

        if (!circleOne || !buttonMainHolder || !circleTwo) return;

        gsap.set(circleOne, { scale: 1, transformOrigin: '50% 50%' });
        if (circleOneArrow) gsap.set(circleOneArrow, { scale: 1, transformOrigin: '50% 50%' });
        gsap.set(buttonMainHolder, { x: 0, rotation: 0 });
        gsap.set(circleTwo, { scale: 0, x: 0, transformOrigin: '50% 50%' });
        if (circleTwoArrow) gsap.set(circleTwoArrow, { scale: 0, transformOrigin: '50% 50%' });

        const tl = gsap.timeline({ paused: true });
        tl.to(circleOne, { duration: 0.2, scale: 0, ease: 'back.in(2)' }, 0);
        if (circleOneArrow) {
          tl.to(circleOneArrow, { duration: 0.2, scale: 0, ease: 'back.in(2)' }, 0.1);
        }
        tl.to(
          buttonMainHolder,
          { duration: 0.25, x: '-1.6rem', rotation: -4, ease: 'back.out(2)' },
          0.22
        );
        tl.to(circleTwo, { duration: 0.45, scale: 1, x: '2rem', ease: 'back.out(2)' }, 0.26);
        if (circleTwoArrow) {
          tl.to(circleTwoArrow, { duration: 0.35, scale: 1, ease: 'back.out(2)' }, 0.36);
        }

        const onEnter = () => tl.play();
        const onLeave = () => tl.reverse();
        buttonElement.addEventListener('mouseenter', onEnter);
        buttonElement.addEventListener('mouseleave', onLeave);
        cleanups.push(() => {
          buttonElement.removeEventListener('mouseenter', onEnter);
          buttonElement.removeEventListener('mouseleave', onLeave);
        });
      });

      // 4) Product Can Float + Coffee Splash Hover (Home 01, All Products, Category)
      if (enableCanFloat) {
        const canElements = gsap.utils.toArray<HTMLElement>(
          '.image-wrapper.can-product:not(._02)'
        );
        gsap.set(canElements, { y: 0 });
        canElements.forEach((canElement) => {
          gsap.to(canElement, {
            y: -41,
            duration: 2,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
            overwrite: 'auto',
          });

          const card = canElement.closest('.w-dyn-item') || canElement.parentElement;
          const splash = card?.querySelector('.image-wrapper.coffee-splash');
          if (!splash) return;

          gsap.set(splash, { autoAlpha: 0, scale: 0, transformOrigin: '50% 50%' });
          gsap.set(canElement, { rotation: 7, transformOrigin: '50% 50%' });

          const hoverTl = gsap.timeline({
            paused: true,
            defaults: { duration: 0.35, ease: 'power2.out', overwrite: 'auto' },
          });
          hoverTl.to(splash, { autoAlpha: 1, scale: 1 }, 0).to(canElement, { rotation: 0 }, 0);

          const targetTrigger = (card?.querySelector('.product-wrapper') as HTMLElement) || canElement;
          const onEnter = () => hoverTl.timeScale(1).play();
          const onLeave = () => hoverTl.timeScale(1).reverse();
          targetTrigger.addEventListener('mouseenter', onEnter);
          targetTrigger.addEventListener('mouseleave', onLeave);
          cleanups.push(() => {
            targetTrigger.removeEventListener('mouseenter', onEnter);
            targetTrigger.removeEventListener('mouseleave', onLeave);
          });
        });
      }

      // 5) Flavor Slider Splash Hover Only (Home 02 & PDP — NO float, NO rotation)
      if (enableFlavorSliderSplash) {
        const canEls02 = gsap.utils.toArray<HTMLElement>('.image-wrapper.can-product._02');
        canEls02.forEach((canEl) => {
          const item = canEl.closest('.w-dyn-item') || canEl.parentElement;
          const splash = item?.querySelector('.image-wrapper.coffee-splash._02');
          if (!splash) return;

          gsap.set(splash, { autoAlpha: 0, scale: 0, transformOrigin: '50% 50%' });
          const tl = gsap.timeline({
            paused: true,
            defaults: { duration: 0.35, ease: 'power2.out', overwrite: 'auto' },
          });
          tl.to(splash, { autoAlpha: 1, scale: 1 });

          const trigger = (item?.querySelector('.product-wrapper') as HTMLElement) || canEl;
          const onEnter = () => tl.play();
          const onLeave = () => tl.reverse();
          trigger.addEventListener('mouseenter', onEnter);
          trigger.addEventListener('mouseleave', onLeave);
          cleanups.push(() => {
            trigger.removeEventListener('mouseenter', onEnter);
            trigger.removeEventListener('mouseleave', onLeave);
          });
        });
      }

      // 6) Homepage Intro 3-Photo Hover Stack Bounce
      if (enableIntroHoverStack) {
        const parentCol = document.querySelector<HTMLElement>('.column.intro-left');
        if (parentCol) {
          const hoverItems = gsap.utils.toArray<HTMLElement>(
            '.column.intro-left .image-wrapper, .column.intro-left .intro-middle-image-wrapper'
          );
          hoverItems.forEach((el, idx) => {
            el.dataset.baseZ = String(idx + 1);
            el.style.zIndex = String(idx + 1);
            el.style.willChange = 'transform';

            const onEnter = () => {
              hoverItems.forEach((other) => {
                other.style.zIndex = other.dataset.baseZ || '1';
              });
              el.style.zIndex = '9999';
              gsap.killTweensOf(el);
              const bounceTl = gsap.timeline({ defaults: { overwrite: 'auto' } });
              bounceTl
                .to(el, { y: -34, scale: 1.07, duration: 0.14, ease: 'power3.out' })
                .to(el, { y: -18, duration: 0.18, ease: 'power2.in' })
                .to(el, { y: -22, duration: 0.38, ease: 'elastic.out(1.2, 0.35)' });
            };

            const onLeave = () => {
              gsap.killTweensOf(el);
              gsap.to(el, { y: 0, scale: 1, duration: 0.18, ease: 'power2.out', overwrite: 'auto' });
              hoverItems.forEach((other) => {
                other.style.zIndex = other.dataset.baseZ || '1';
              });
            };

            el.addEventListener('mouseenter', onEnter);
            el.addEventListener('mouseleave', onLeave);
            cleanups.push(() => {
              el.removeEventListener('mouseenter', onEnter);
              el.removeEventListener('mouseleave', onLeave);
            });
          });
        }
      }
    });

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh(true);
    }, 180);

    return () => {
      window.clearTimeout(refreshId);
      cleanups.forEach((fn) => fn());
      splits.forEach((s) => s.revert());
      ctx.revert();
    };
  }, [routeKey, enableCanFloat, enableIntroHoverStack, enableFlavorSliderSplash]);
}
