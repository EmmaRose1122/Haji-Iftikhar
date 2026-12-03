'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import type { ImpactStat } from '@/types/portfolio';

interface ImpactCountersProps {
  stats: ImpactStat[];
}

function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [displayValue, setDisplayValue] = useState(target);

  useEffect(() => {
    if (!isInView) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      return;
    }

    const durationMs = 950;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.max(1, Math.round(target * eased)));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target]);

  return (
    <span
      ref={ref}
      dir="ltr"
      className="font-latin tabular-nums text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1626] inline-block"
    >
      {displayValue.toLocaleString('en-US')}
      <span className="text-[#B88F3B]">{suffix}</span>
    </span>
  );
}

export default function ImpactCounters({ stats }: ImpactCountersProps) {
  return (
    <section
      aria-label="فلاحی خدمات کے نمایاں اعداد و شمار"
      className="relative bg-white border-b border-[#E5DEC9] shadow-[0_12px_32px_-20px_rgba(11,22,38,0.12)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="surface-3d-light rounded-2xl p-4 sm:p-5 flex flex-col items-start text-right"
            >
              <AnimatedNumber target={stat.value} suffix={stat.suffix} />
              <p className="mt-2 text-sm sm:text-[15px] font-bold text-[#0B1626] leading-[2.05]">
                {stat.label}
              </p>
              <p className="mt-1 text-xs text-[#516070] leading-[2]">
                {stat.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
