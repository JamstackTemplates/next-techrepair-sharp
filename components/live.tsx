'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/**
 * Adds `is-live` once the wrapped element scrolls into view, which starts its one-time CSS motion
 * (the copper "current" along a trace, tags swinging onto the rail). Without JavaScript, or with
 * reduced motion, the art is simply shown at rest.
 */
export function Live({ children, className = '', as: Tag = 'div' }: { children: ReactNode; className?: string; as?: 'div' | 'section' }) {
  const ref = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { setLive(true); observer.disconnect(); }
    }, { threshold: .35 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <Tag ref={ref} className={`${className} ${live ? 'is-live' : ''}`}>{children}</Tag>;
}
