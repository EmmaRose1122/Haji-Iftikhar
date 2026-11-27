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
      className="font-latin tabular-nums text-3xl sm:text-4xl font-bold tracking-tight text-[#064E3B] inline-block"
    >
      {displayValue.toLocaleString('en-US')}
      <span className="text-[#B8860B]">{suffix}</span>
    </span>
  );
}

export default function ImpactCounters({ stats }: ImpactCountersProps) {
  return (
    <section
      aria-label="فلاحی خدمات کے نمایاں اعداد و شمار"
      className="bg-white border-b border-[#064E3B]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="flex flex-col items-start text-right pt-2 border-t border-[#D4AF37]/40"
            >
              <AnimatedNumber target={stat.value} suffix={stat.suffix} />
              <p className="mt-2 text-sm sm:text-[15px] font-semibold text-[#1A2421] leading-[2.1]">
                {stat.label}
              </p>
              <p className="mt-1 text-xs text-[#556660] leading-[2]">
                {stat.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
