import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import ProgressIndicator from './ProgressIndicator.jsx';

function easeOutQuint(t) {
  return 1 - Math.pow(1 - t, 5);
}

/**
 * Home experience: scroll-driven moon & six-part daily horoscope.
 * Scrolling is intentionally scoped exclusively to the circular moon hit-zone
 * so text remains calm and undisturbed unless the user turns the moon itself.
 */
export default function ReadingStage({
  reading,
  scrollTargetRef,
  moonBounds,
  reducedMotion,
}) {
  const { sections, sunSign, risingSign } = reading;
  const maxIndex = sections.length - 1;

  const [activeIndex, setActiveIndex] = useState(0);
  const [displayedIndex, setDisplayedIndex] = useState(0);
  const [hasScrolled, setHasScrolled] = useState(false);

  const scrollWrapperRef = useRef(null);
  const scrollContentRef = useRef(null);
  const moonZoneRef = useRef(null);
  const lenisRef = useRef(null);
  const activeIndexRef = useRef(0);
  const displayedIndexRef = useRef(0);
  const directionRef = useRef(1);
  const snapTimeoutRef = useRef(null);
  const isProgrammaticScrollRef = useRef(false);

  const leftColRef = useRef(null);
  const rightColRef = useRef(null);
  const tlRef = useRef(null);

  const getMaxScroll = useCallback(() => {
    const wrapper = scrollWrapperRef.current;
    if (!wrapper) return 1;
    return Math.max(1, wrapper.scrollHeight - wrapper.clientHeight);
  }, []);

  const scrollToSection = useCallback(
    (index, durationOverride) => {
      const clamped = Math.max(0, Math.min(maxIndex, index));
      const lenis = lenisRef.current;
      const maxScroll = getMaxScroll();
      const targetY = (clamped / maxIndex) * maxScroll;

      if (snapTimeoutRef.current) {
        clearTimeout(snapTimeoutRef.current);
        snapTimeoutRef.current = null;
      }

      if (!lenis) return;

      isProgrammaticScrollRef.current = true;
      const duration = reducedMotion ? 0 : (durationOverride ?? 1.0);

      lenis.scrollTo(targetY, {
        duration,
        easing: easeOutQuint,
        onComplete: () => {
          isProgrammaticScrollRef.current = false;
        },
      });
    },
    [getMaxScroll, maxIndex, reducedMotion]
  );

  // Scoped Lenis attached exclusively to the circular moon hit-zone
  useEffect(() => {
    const wrapper = scrollWrapperRef.current;
    const content = scrollContentRef.current;
    const moonZone = moonZoneRef.current;
    if (!wrapper || !content || !moonZone) return undefined;

    wrapper.scrollTop = 0;
    scrollTargetRef.current = 0;

    const lenis = new Lenis({
      wrapper,
      content,
      eventsTarget: moonZone,
      syncTouch: true,
      gestureOrientation: 'both',
      lerp: reducedMotion ? 1 : 0.085,
      smoothWheel: !reducedMotion,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.4,
      virtualScroll: ({ event }) => {
        const rect = moonZone.getBoundingClientRect();
        const clientX =
          'touches' in event && event.touches?.[0]
            ? event.touches[0].clientX
            : event.clientX;
        const clientY =
          'touches' in event && event.touches?.[0]
            ? event.touches[0].clientY
            : event.clientY;

        if (!Number.isFinite(clientX) || !Number.isFinite(clientY)) return true;

        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const radius = rect.width / 2;
        const dx = clientX - cx;
        const dy = clientY - cy;
        return dx * dx + dy * dy <= radius * radius;
      },
    });
    lenisRef.current = lenis;

    const scheduleSoftSnap = () => {
      if (snapTimeoutRef.current) clearTimeout(snapTimeoutRef.current);
      if (reducedMotion) return;

      snapTimeoutRef.current = setTimeout(() => {
        if (!lenisRef.current) return;
        if (Math.abs(lenisRef.current.velocity) > 0.35) {
          scheduleSoftSnap();
          return;
        }

        const currentTarget = scrollTargetRef.current;
        const nearest = Math.round(currentTarget);
        if (Math.abs(currentTarget - nearest) > 0.012) {
          scrollToSection(nearest, 0.72);
        }
      }, 170);
    };

    lenis.on('scroll', ({ scroll, limit }) => {
      const safeLimit = Math.max(1, limit);
      const progress = Math.max(0, Math.min(maxIndex, (scroll / safeLimit) * maxIndex));
      scrollTargetRef.current = progress;

      if (progress > 0.14) {
        setHasScrolled(true);
      }

      const nextIndex = Math.round(progress);
      if (nextIndex !== activeIndexRef.current) {
        directionRef.current = nextIndex > activeIndexRef.current ? 1 : -1;
        activeIndexRef.current = nextIndex;
        setActiveIndex(nextIndex);
      }

      if (!isProgrammaticScrollRef.current) {
        scheduleSoftSnap();
      }
    });

    const cancelProgrammaticFlag = () => {
      isProgrammaticScrollRef.current = false;
    };
    moonZone.addEventListener('wheel', cancelProgrammaticFlag, { passive: true });
    moonZone.addEventListener('touchstart', cancelProgrammaticFlag, { passive: true });

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const handleResize = () => {
      lenis.resize();
      const currentTarget = (activeIndexRef.current / maxIndex) * getMaxScroll();
      lenis.scrollTo(currentTarget, { immediate: true });
    };
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      if (snapTimeoutRef.current) clearTimeout(snapTimeoutRef.current);
      moonZone.removeEventListener('wheel', cancelProgrammaticFlag);
      moonZone.removeEventListener('touchstart', cancelProgrammaticFlag);
      window.removeEventListener('resize', handleResize);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [getMaxScroll, maxIndex, reducedMotion, scrollTargetRef, scrollToSection]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        scrollToSection(activeIndexRef.current + 1);
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        scrollToSection(activeIndexRef.current - 1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        scrollToSection(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        scrollToSection(maxIndex);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [maxIndex, scrollToSection]);

  // Initial entrance animation
  useEffect(() => {
    const leftEls = leftColRef.current?.querySelectorAll('[data-anim]') || [];
    const rightEls = rightColRef.current?.querySelectorAll('[data-anim]') || [];
    const targets = [...leftEls, ...rightEls];
    if (!targets.length) return undefined;

    if (reducedMotion) {
      gsap.fromTo(targets, { opacity: 0 }, { opacity: 1, duration: 0.3 });
      return undefined;
    }

    const tween = gsap.fromTo(
      targets,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.75, stagger: 0.05, ease: 'power3.out', clearProps: 'transform' }
    );
    return () => tween.kill();
  }, [reducedMotion]);

  // GSAP cross-fade when active section changes
  useEffect(() => {
    if (activeIndex === displayedIndexRef.current) return undefined;

    const leftEls = leftColRef.current?.querySelectorAll('[data-anim]') || [];
    const rightEls = rightColRef.current?.querySelectorAll('[data-anim]') || [];
    const targets = [...leftEls, ...rightEls];

    tlRef.current?.kill();

    if (reducedMotion) {
      const tl = gsap.timeline();
      tl.to(targets, {
        opacity: 0,
        duration: 0.16,
        ease: 'power1.out',
        onComplete: () => {
          displayedIndexRef.current = activeIndex;
          setDisplayedIndex(activeIndex);
        },
      }).to(targets, {
        opacity: 1,
        duration: 0.24,
        ease: 'power1.out',
      });
      tlRef.current = tl;
      return undefined;
    }

    const dir = directionRef.current;
    const outY = dir >= 0 ? -12 : 12;
    const inY = dir >= 0 ? 16 : -16;

    const tl = gsap.timeline();
    tl.to(targets, {
      opacity: 0,
      y: outY,
      duration: 0.22,
      stagger: 0.015,
      ease: 'power2.in',
      onComplete: () => {
        displayedIndexRef.current = activeIndex;
        setDisplayedIndex(activeIndex);
      },
    }).fromTo(
      targets,
      { opacity: 0, y: inY },
      {
        opacity: 1,
        y: 0,
        duration: 0.52,
        stagger: 0.035,
        ease: 'power3.out',
        clearProps: 'transform',
      }
    );

    tlRef.current = tl;
    return undefined;
  }, [activeIndex, reducedMotion]);

  const currentSection = sections[displayedIndex] || sections[0];

  return (
    <div className="reading-shell">
      {/* Hidden internal scroll container driven solely by wheel/touch over the moon */}
      <div className="moon-scroll-wrapper" ref={scrollWrapperRef} aria-hidden="true">
        <div className="moon-scroll-content" ref={scrollContentRef} />
      </div>

      {/* Circular interactive scroll target positioned strictly over the 3D moon */}
      <div
        ref={moonZoneRef}
        className="moon-scroll-zone"
        style={{
          left: `${moonBounds.x}px`,
          top: `${moonBounds.y}px`,
          width: `${moonBounds.diameter}px`,
          height: `${moonBounds.diameter}px`,
        }}
        title="Scroll on the moon to turn through today's sections"
      />

      <div className="reading-viewport">
        <main className="editorial-stage" aria-live="polite">
          <section className="editorial-left" ref={leftColRef} aria-labelledby="section-heading">
            <p className="section-kicker" data-anim>
              <span>{currentSection.numeral}</span>
              <span className="kicker-sep">/</span>
              <span>06</span>
              <span className="kicker-dot" aria-hidden="true">
                ·
              </span>
              <span>{currentSection.title}</span>
            </p>

            <h1 id="section-heading" className="section-headline" data-anim>
              {currentSection.headline}
            </h1>

            <p className="section-summary" data-anim>
              {currentSection.summary}
            </p>

            <div className="section-indicators" data-anim>
              <p className="indicator-line">{currentSection.energy}</p>
              <p className="indicator-line indicator-muted">{currentSection.bestTime}</p>
            </div>
          </section>

          <div className="moon-breathing-space" aria-hidden="true" />

          <aside className="editorial-right" ref={rightColRef} aria-label="Detailed daily reading">
            <p className="right-kicker" data-anim>
              Reflection · {currentSection.shortTitle}
            </p>
            <p className="section-body" data-anim>
              {currentSection.body}
            </p>
            <p className="right-footnote" data-anim>
              {sunSign.name} Sun · {risingSign.name} Rising
            </p>
          </aside>
        </main>

        <ProgressIndicator
          sections={sections}
          activeIndex={activeIndex}
          onSelect={(idx) => scrollToSection(idx)}
        />

        <div
          className={`scroll-cue ${hasScrolled || activeIndex > 0 ? 'is-hidden' : ''}`}
          aria-hidden="true"
        >
          <span>Scroll on the moon</span>
          <span className="scroll-cue-line" />
        </div>
      </div>
    </div>
  );
}
