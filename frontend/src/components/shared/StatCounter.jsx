import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

export function StatCounter({ value, suffix = "", label, testid }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(0);
  const target = parseInt(value, 10) || 0;

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1200;
    const startTime = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, target]);

  return (
    <div ref={ref} data-testid={testid} className="text-center">
      <div className="font-heading text-4xl font-bold text-white sm:text-5xl">
        {display}
        <span className="text-cyan">{suffix}</span>
      </div>
      <div className="mt-2 text-sm text-gray-400">{label}</div>
    </div>
  );
}
