import { useCallback, useEffect, useRef, useState } from 'react';
import { ASSETS } from '../content/assets';

/**
 * Clean luxury intro overlay featuring the Eats nRoots™ logo (ENR LOGO-01.png).
 * Plays once per fresh page load (~1.75s), never replays on internal route navigation,
 * respects prefers-reduced-motion, and can be dismissed immediately on click or Escape.
 */
export function IntroOverlay() {
  const [phase, setPhase] = useState<'visible' | 'exiting' | 'done'>(() => {
    if (typeof window === 'undefined') return 'done';
    if (
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'done';
    }
    return 'visible';
  });

  const timersRef = useRef<number[]>([]);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  const dismissNow = useCallback(() => {
    setPhase((current) => {
      if (current !== 'visible') return current;
      schedule(() => setPhase('done'), 560);
      return 'exiting';
    });
  }, [schedule]);

  useEffect(() => {
    if (phase === 'done') return;

    schedule(() => setPhase((c) => (c === 'visible' ? 'exiting' : c)), 1150);
    schedule(() => setPhase('done'), 1780);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismissNow();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
    // Mount-only lifecycle so exit transition does not restart timers
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      className={`ss-intro-overlay${phase === 'exiting' ? ' ss-intro-exiting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Welcome to Eats nRoots"
      onClick={dismissNow}
    >
      <div className="ss-intro-inner">
        <img
          src={ASSETS.logoDark}
          alt="Eats nRoots"
          className="ss-intro-logo"
          loading="eager"
          decoding="sync"
        />
        <div className="ss-intro-tagline">Slow-Roasted Mithila Fox Nuts</div>
        <div className="ss-intro-bar" aria-hidden="true">
          <div className="ss-intro-bar-fill" />
        </div>
      </div>
    </div>
  );
}
