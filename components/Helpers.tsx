'use client';
import { useEffect } from 'react';

/** Two small services: a link opens the closed list it points into (#source-7), and a film that was started pauses once it is out of view. */
export function Helpers() {
  useEffect(() => {
    const open = () => {
      const el = location.hash.length > 1 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
      const box = el?.closest('details');
      if (el && box && !box.open) { box.open = true; el.scrollIntoView(); }
    };
    open();
    window.addEventListener('hashchange', open);
    const away = new IntersectionObserver((seen) => seen.forEach((s) => { if (!s.isIntersecting) (s.target as HTMLVideoElement).pause(); }));
    document.querySelectorAll('video').forEach((v) => away.observe(v));
    return () => { window.removeEventListener('hashchange', open); away.disconnect(); };
  }, []);
  return null;
}
