import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';

// Counts up from 0 to `value` the first time it scrolls into view.
export default function Counter({ value, decimals = 0, suffix = '', format = false }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [inView, value]);

  const text = format
    ? Math.round(display).toLocaleString('en-US')
    : display.toFixed(decimals);

  return (
    <span ref={ref}>
      {text}
      {suffix}
    </span>
  );
}
