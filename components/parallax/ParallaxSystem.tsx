'use client';

import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface ParallaxContextValue {
  debugMode: boolean;
  toggleDebug: () => void;
  reducedMotion: boolean;
  isMobile: boolean;
}

const ParallaxContext = createContext<ParallaxContextValue>({
  debugMode: false,
  toggleDebug: () => {},
  reducedMotion: false,
  isMobile: false,
});

export function useParallaxContext() {
  return useContext(ParallaxContext);
}

export function ParallaxProvider({ children }: { children: ReactNode }) {
  const [debugMode, setDebugMode] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobileQuery = window.matchMedia('(max-width: 767px)');

    const syncFlags = () => {
      setReducedMotion(motionQuery.matches);
      setIsMobile(mobileQuery.matches);
    };

    syncFlags();
    motionQuery.addEventListener('change', syncFlags);
    mobileQuery.addEventListener('change', syncFlags);

    // Refresh ScrollTrigger on resize and image loads
    const handleRefresh = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener('resize', handleRefresh);
    window.addEventListener('load', handleRefresh);

    // Press "P" to toggle parallax debug speed overlay
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'p' || e.key === 'P') {
        setDebugMode((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      motionQuery.removeEventListener('change', syncFlags);
      mobileQuery.removeEventListener('change', syncFlags);
      window.removeEventListener('resize', handleRefresh);
      window.removeEventListener('load', handleRefresh);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <ParallaxContext.Provider
      value={{
        debugMode,
        toggleDebug: () => setDebugMode((prev) => !prev),
        reducedMotion,
        isMobile,
      }}
    >
      {children}

      {debugMode && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 right-4 z-50 border border-[#FAF9F6]/25 bg-[#121316]/95 px-3.5 py-2 text-[11px] font-mono-tabular uppercase tracking-wider text-[#FAF9F6] shadow-lg"
        >
          <span>Parallax Inspector Active</span>
          <span className="mx-2 text-[#FAF9F6]/40">·</span>
          <button
            type="button"
            onClick={() => setDebugMode(false)}
            className="underline decoration-[#FAF9F6]/40 underline-offset-2 hover:text-white"
          >
            Press P to close
          </button>
        </div>
      )}
    </ParallaxContext.Provider>
  );
}

export interface UseParallaxOptions {
  speed?: number;
  horizontalPercent?: number;
  innerPercent?: number;
  scaleFrom?: number;
  scaleTo?: number;
  allowOnMobile?: boolean;
  disabled?: boolean;
}

/**
 * Reusable GSAP ScrollTrigger parallax hook.
 * Animates only compositor properties (transform: translate3d, scale) with scrub: true and ease: "none".
 */
export function useParallax<T extends HTMLElement = HTMLDivElement>(
  options: UseParallaxOptions = {}
) {
  const {
    speed = 0,
    horizontalPercent = 0,
    innerPercent = 0,
    scaleFrom,
    scaleTo,
    allowOnMobile = false,
    disabled = false,
  } = options;

  const ref = useRef<T | null>(null);
  const { reducedMotion, isMobile } = useParallaxContext();

  const shouldAnimate =
    !disabled &&
    !reducedMotion &&
    (!isMobile || allowOnMobile) &&
    (speed !== 0 ||
      horizontalPercent !== 0 ||
      innerPercent !== 0 ||
      (scaleFrom !== undefined && scaleTo !== undefined));

  useEffect(() => {
    const el = ref.current;
    if (!el || !shouldAnimate) {
      if (el) {
        gsap.set(el, { clearProps: 'transform' });
      }
      return;
    }

    const triggerTarget = el.parentElement ?? el;
    const travelPx = speed * 240;

    const fromVars: gsap.TweenVars = {
      y: speed !== 0 ? -travelPx : 0,
      xPercent: horizontalPercent !== 0 ? -horizontalPercent / 2 : 0,
      yPercent: innerPercent !== 0 ? -innerPercent : 0,
      scale: scaleFrom ?? 1,
      force3D: true,
    };

    const toVars: gsap.TweenVars = {
      y: speed !== 0 ? travelPx : 0,
      xPercent: horizontalPercent !== 0 ? horizontalPercent / 2 : 0,
      yPercent: innerPercent !== 0 ? innerPercent : 0,
      scale: scaleTo ?? 1,
      ease: 'none',
      force3D: true,
      scrollTrigger: {
        trigger: triggerTarget,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        invalidateOnRefresh: true,
      },
    };

    const ctx = gsap.context(() => {
      gsap.fromTo(el, fromVars, toVars);
    }, el);

    return () => {
      ctx.revert();
    };
  }, [
    shouldAnimate,
    speed,
    horizontalPercent,
    innerPercent,
    scaleFrom,
    scaleTo,
  ]);

  return { ref, shouldAnimate };
}

export interface ParallaxLayerProps {
  children: ReactNode;
  speed?: number;
  horizontalPercent?: number;
  innerPercent?: number;
  scaleFrom?: number;
  scaleTo?: number;
  allowOnMobile?: boolean;
  disabled?: boolean;
  label?: string;
  className?: string;
}

export function ParallaxLayer({
  children,
  speed = 0,
  horizontalPercent = 0,
  innerPercent = 0,
  scaleFrom,
  scaleTo,
  allowOnMobile = false,
  disabled = false,
  label,
  className = '',
}: ParallaxLayerProps) {
  const { debugMode, reducedMotion, isMobile } = useParallaxContext();
  const { ref, shouldAnimate } = useParallax<HTMLDivElement>({
    speed,
    horizontalPercent,
    innerPercent,
    scaleFrom,
    scaleTo,
    allowOnMobile,
    disabled,
  });

  const debugText = [
    label ? label : null,
    speed !== 0 ? `speed: ${speed > 0 ? `+${speed}` : speed}` : null,
    horizontalPercent !== 0 ? `x: ${horizontalPercent}%` : null,
    innerPercent !== 0 ? `innerY: ${innerPercent}%` : null,
    scaleFrom !== undefined && scaleTo !== undefined
      ? `scale: ${scaleFrom}->${scaleTo}`
      : null,
    reducedMotion ? 'reduced-motion: static' : isMobile && !allowOnMobile ? 'mobile: static' : null,
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <div
      ref={ref}
      style={{
        willChange: shouldAnimate ? 'transform' : 'auto',
      }}
      className={`relative ${className}`}
    >
      {children}
      {debugMode && (
        <span className="pointer-events-none absolute left-2 top-2 z-40 border border-[#FAF9F6]/30 bg-[#121316]/90 px-2 py-0.5 font-mono-tabular text-[10px] tracking-wider text-[#FAF9F6]">
          {debugText || 'speed: 0'}
        </span>
      )}
    </div>
  );
}
