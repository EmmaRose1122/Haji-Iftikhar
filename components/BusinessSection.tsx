'use client';

import { motion } from 'motion/react';
import {
  Building2,
  Compass,
  FileCheck2,
  Globe2,
  GraduationCap,
  Ship,
} from 'lucide-react';
import type { BusinessIconKey, BusinessVenture } from '@/types/portfolio';

interface BusinessSectionProps {
  ventures: BusinessVenture[];
}

const ICON_MAP: Record<BusinessIconKey, typeof Globe2> = {
  import: Globe2,
  customs: FileCheck2,
  shipping: Ship,
  education: GraduationCap,
  hajj: Compass,
  realestate: Building2,
};

export default function BusinessSection({ ventures }: BusinessSectionProps) {
  return (
    <section
      id="business"
      className="scroll-mt-20 relative overflow-hidden bg-[#0B1626] text-[#FAF7F1] py-16 sm:py-24 architectural-grid-dark border-b border-[#E6CA82]/25"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(200,162,82,0.12)_0%,transparent_65%)] blur-2xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12"
        >
          <div className="text-right max-w-2xl">
            <div className="inline-flex items-center gap-3 mb-3">
              <span aria-hidden="true" className="w-8 h-[2px] bg-[#E6CA82]" />
              <span className="text-sm font-semibold text-[#E6CA82] leading-[2]">
                بزنس معلومات اور شراکت داریاں
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white leading-[2] text-balance">
              کاروباری شعبہ جات، بین الاقوامی تجارت اور ترقیاتی شراکت داریاں
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#C6D3DF] leading-[2.25] max-w-md text-right">
            امپورٹ، کسٹم کلیرنس، چائنہ تا پاکستان کنٹینرز ہینڈلنگ، تعلیم، حرمین حج و عمرہ سروسز اور ٹاؤن ڈویلپمنٹ کے شعبوں میں کلیدی شراکت داری۔
          </p>
        </motion.div>

        {/* 6 Business Ventures 3D Executive Grid */}
        <div
          data-testid="business-ventures-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {ventures.map((venture, idx) => {
            const Icon = ICON_MAP[venture.iconKey] ?? Building2;
            return (
              <motion.article
                key={venture.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group surface-3d-dark rounded-2xl p-6 sm:p-7 flex flex-col justify-between text-right"
              >
                <div>
                  {/* Clean unboxed top row: editorial number + sector + subtle 3D icon */}
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2 text-xs text-[#E6CA82] leading-[2]">
                      <span className="font-latin tabular-nums font-bold">
                        {venture.index}
                      </span>
                      <span aria-hidden="true" className="text-[#E6CA82]/40">
                        ·
                      </span>
                      <span className="text-[#C6D3DF] font-medium">
                        {venture.sector}
                      </span>
                    </div>

                    <span className="w-10 h-10 rounded-xl bg-gradient-to-b from-[#1D395C] to-[#0E1E33] border border-[#E6CA82]/35 shadow-[inset_0_1px_0_rgba(230,202,130,0.3)] flex items-center justify-center text-[#E6CA82] shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-[19px] font-bold text-white leading-[2.15] mb-3 group-hover:text-[#E6CA82] transition-colors">
                    {venture.title}
                  </h3>

                  <p className="text-sm sm:text-[15px] text-[#CBD6E1] leading-[2.3]">
                    {venture.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="text-[#9FB0C2] leading-[2]">دائرہ کار</span>
                  <span className="font-semibold text-[#E6CA82] leading-[2]">
                    {venture.scope}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
