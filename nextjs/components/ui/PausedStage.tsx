'use client';

import { useEffect, useRef, useState, type ComponentProps } from 'react';

/** A <div> marked data-paused while it is off screen: its CSS pauses the animations then. */
export default function PausedStage(props: ComponentProps<'div'>) {
  const ref = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry) setPaused(!entry.isIntersecting); });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} {...props} data-paused={paused ? '' : undefined} />;
}
