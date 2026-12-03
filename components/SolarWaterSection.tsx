'use client';

import { motion } from 'motion/react';
import { Droplets, MapPin, Sun } from 'lucide-react';
import type { WaterMajorProject, WaterVillage } from '@/types/portfolio';

interface SolarWaterSectionProps {
  majorProjects: WaterMajorProject[];
  villages: WaterVillage[];
}

export default function SolarWaterSection({
  majorProjects,
  villages,
}: SolarWaterSectionProps) {
  return (
    <section
      id="water"
      className="scroll-mt-20 bg-[#F3EFE8] text-[#1A2530] py-18 sm:py-24 border-b border-[#E6E0D6]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
          className="text-right max-w-3xl mb-12"
        >
          <div className="inline-flex items-center gap-3 mb-3">
            <span aria-hidden="true" className="w-8 h-[1.5px] bg-[#9A7B3E]" />
            <span className="text-sm font-semibold text-[#7D612C] leading-[2]">
              صاف پانی اور شمسی توانائی کا دیہی نیٹ ورک
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold text-[#0F1E2E] leading-[2] text-balance mb-4">
            سولر ٹیوب ویلز، فلٹریشن پلانٹس اور پختہ کھالوں کا جال
          </h2>

          <p className="text-base sm:text-lg text-[#3D4B59] leading-[2.35]">
            دیہات میں پینے کے صاف پانی کی فراہمی، زرعی سہولت اور بجلی کے مسائل کے مستقل حل کے لیے سولر ٹربائنز، واٹر فلٹریشن پلانٹس اور 11 دیہات میں سولر ٹیوب ویلز مع پختہ کمرے اور کھال تعمیر کیے گئے ہیں۔
          </p>
        </motion.div>

        {/* Three Highlighted Major Water Installations */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {majorProjects.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="rounded-2xl bg-white border border-[#E6E0D6] p-6 sm:p-7 text-right shadow-[0_8px_24px_-18px_rgba(15,30,46,0.14)]"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-latin tabular-nums text-xs font-semibold tracking-wider text-[#7D612C]">
                  CHAK {item.code}
                </span>
                {idx === 2 ? (
                  <Sun className="w-5 h-5 text-[#9A7B3E]" aria-hidden="true" />
                ) : (
                  <Droplets className="w-5 h-5 text-[#9A7B3E]" aria-hidden="true" />
                )}
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-[#0F1E2E] leading-[2.1] mb-1">
                {item.village}
              </h3>

              <p className="text-base font-semibold text-[#7D612C] leading-[2.1] mb-3">
                {item.facility}
              </p>

              <p className="text-sm text-[#3D4B59] leading-[2.3]">
                {item.summary}
              </p>
            </motion.div>
          ))}
        </div>

        {/* 11 Villages Midnight Navy Architectural Panel */}
        <div className="rounded-3xl bg-[#0F1E2E] text-[#FBF9F5] p-6 sm:p-10 border border-[#1E3349]">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8 pb-6 border-b border-white/10 text-right">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white leading-[2.1]">
                11 دیہات میں سولر ٹیوب ویلز، پختہ کمرے اور کھال
              </h3>
              <p className="text-sm sm:text-base text-[#C6D1DC] leading-[2.2] mt-1">
                ہر گاؤں میں مکمل سولر سسٹم، محفوظ مشینری کمرہ اور پختہ پانی کا کھال تعمیر کیا گیا ہے
              </p>
            </div>
            <div className="text-sm font-semibold text-[#D4BA7A] whitespace-nowrap shrink-0 leading-[2]">
              کل دیہات:{' '}
              <span className="font-latin tabular-nums text-lg text-white">
                {villages.length}
              </span>
            </div>
          </div>

          <div
            data-testid="water-villages-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {villages.map((village, index) => (
              <motion.div
                key={village.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.035, 0.35) }}
                className="rounded-xl bg-[#16293E] border border-white/10 hover:border-[#D4BA7A]/55 px-5 py-4 transition-colors text-right"
              >
                <div className="flex items-center justify-between gap-3 mb-1.5">
                  <span className="font-latin tabular-nums text-xs font-semibold text-[#D4BA7A]">
                    {String(village.id).padStart(2, '0')}
                  </span>
                  <MapPin className="w-3.5 h-3.5 text-[#D4BA7A]/75 shrink-0" aria-hidden="true" />
                </div>
                <p className="text-base sm:text-lg font-bold text-white leading-[2.1]">
                  {village.name}
                </p>
                <p className="text-xs text-[#BCC8D4] leading-[2] mt-1">
                  {village.scope}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
