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
      className="scroll-mt-20 bg-[#F1EBE0] text-[#142030] py-18 sm:py-24 border-b border-[#DED5C3]"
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
            <span aria-hidden="true" className="w-8 h-[2px] bg-[#C8A252]" />
            <span className="text-sm font-semibold text-[#8F6D26] leading-[2]">
              صاف پانی اور شمسی توانائی کا دیہی نیٹ ورک
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold text-[#0B1626] leading-[2] text-balance mb-4">
            سولر ٹیوب ویلز، فلٹریشن پلانٹس اور پختہ کھالوں کا جال
          </h2>

          <p className="text-base sm:text-lg text-[#354554] leading-[2.35]">
            دیہات میں پینے کے صاف پانی کی فراہمی، زرعی سہولت اور بجلی کے مسائل کے مستقل حل کے لیے سولر ٹربائنز، واٹر فلٹریشن پلانٹس اور 11 دیہات میں سولر ٹیوب ویلز مع پختہ کمرے اور کھال تعمیر کیے گئے ہیں۔
          </p>
        </motion.div>

        {/* Three Highlighted 3D Water Installations */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {majorProjects.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="surface-3d-light rounded-2xl p-6 sm:p-7 text-right"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-latin tabular-nums text-xs font-bold tracking-wider text-[#8F6D26]">
                  CHAK {item.code}
                </span>
                {idx === 2 ? (
                  <Sun className="w-5 h-5 text-[#B88F3B]" aria-hidden="true" />
                ) : (
                  <Droplets className="w-5 h-5 text-[#B88F3B]" aria-hidden="true" />
                )}
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-[#0B1626] leading-[2.1] mb-1">
                {item.village}
              </h3>

              <p className="text-base font-semibold text-[#8F6D26] leading-[2.1] mb-3">
                {item.facility}
              </p>

              <p className="text-sm text-[#354554] leading-[2.3]">
                {item.summary}
              </p>
            </motion.div>
          ))}
        </div>

        {/* 11 Villages 3D Royal Sapphire Panel */}
        <div className="rounded-3xl bg-[#0B1626] text-[#FAF7F1] p-6 sm:p-10 border border-[#E6CA82]/35 shadow-[0_28px_60px_-20px_rgba(7,15,28,0.65)] architectural-grid-dark">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8 pb-6 border-b border-white/10 text-right">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white leading-[2.1]">
                11 دیہات میں سولر ٹیوب ویلز، پختہ کمرے اور کھال
              </h3>
              <p className="text-sm sm:text-base text-[#C6D3DF] leading-[2.2] mt-1">
                ہر گاؤں میں مکمل سولر سسٹم، محفوظ مشینری کمرہ اور پختہ پانی کا کھال تعمیر کیا گیا ہے
              </p>
            </div>
            <div className="text-sm font-semibold text-[#E6CA82] whitespace-nowrap shrink-0 leading-[2]">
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
                className="surface-3d-dark rounded-xl px-5 py-4 text-right"
              >
                <div className="flex items-center justify-between gap-3 mb-1.5">
                  <span className="font-latin tabular-nums text-xs font-bold text-[#E6CA82]">
                    {String(village.id).padStart(2, '0')}
                  </span>
                  <MapPin className="w-3.5 h-3.5 text-[#E6CA82]/80 shrink-0" aria-hidden="true" />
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
