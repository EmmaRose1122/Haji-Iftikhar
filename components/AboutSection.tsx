'use client';

import { motion } from 'motion/react';
import SafeImage from '@/components/SafeImage';
import type { ProfileSettings } from '@/types/portfolio';

interface AboutSectionProps {
  profile: ProfileSettings;
}

const MISSION_PILLARS = [
  {
    index: '01',
    title: 'تعلیم و کردار سازی',
    body: 'اسپائر کالج ڈجکوٹ اور سرکاری سکولوں کی بحالی کے ذریعے علاقے کے طلباء کو جدید علوم و ہنر تک رسائی۔',
  },
  {
    index: '02',
    title: 'عزتِ نفس کے ساتھ کفالت',
    body: 'ماہانہ راشن کارڈ، بچیوں کی شادیوں کے پیکجز اور روزگار کی فراہمی میں مستحقین کے وقار کا مکمل لحاظ۔',
  },
  {
    index: '03',
    title: 'پائیدار دیہی انفراسٹرکچر',
    body: '11 سے زائد دیہات میں سولر ٹیوب ویلز، واٹر فلٹریشن پلانٹس اور جامع مساجد کی مضبوط تعمیر۔',
  },
];

export default function AboutSection({ profile }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="scroll-mt-20 py-16 sm:py-22 bg-[#FAF8F5] border-b border-[#064E3B]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Editorial Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 text-right"
          >
            <div className="inline-flex items-center gap-3 mb-3">
              <span aria-hidden="true" className="w-7 h-[1.5px] bg-[#D4AF37]" />
              <span className="text-sm font-semibold text-[#B8860B] leading-[2]">
                تعارف اور مشن
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#064E3B] leading-[2] text-balance mb-6">
              {profile.bio_heading}
            </h2>

            <p className="text-base sm:text-lg text-[#2C3B36] leading-[2.4] mb-8">
              {profile.bio_body}
            </p>

            {/* Editorial Pull Quote with hairline top/bottom gold dividers (no thick left border) */}
            <blockquote className="py-6 border-y border-[#D4AF37]/45 mb-10">
              <p className="text-lg sm:text-xl font-medium text-[#064E3B] leading-[2.3]">
                ”{profile.bio_highlight}“
              </p>
            </blockquote>

            {/* Three Editorial Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {MISSION_PILLARS.map((pillar) => (
                <div key={pillar.index} className="pt-4 border-t border-[#064E3B]/15">
                  <span className="font-latin tabular-nums text-xs font-semibold tracking-wider text-[#B8860B]">
                    {pillar.index}
                  </span>
                  <h3 className="mt-1 text-base font-bold text-[#064E3B] leading-[2.1]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4A5C56] leading-[2.2]">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Architectural Photo & Regional Focus Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="bg-white rounded-2xl border border-[#064E3B]/12 overflow-hidden shadow-sm">
              <div className="relative aspect-[4/3] w-full bg-[#042F25]">
                <SafeImage
                  src={profile.about_image_url || '/images/aspire-college.jpg'}
                  alt="اسپائر کالج ڈجکوٹ اور تعلیمی مشن"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                  fallbackTitle="اسپائر کالج ڈجکوٹ"
                />
              </div>

              <div className="p-6 sm:p-7 text-right">
                <p className="text-xs font-semibold text-[#B8860B] leading-[2]">
                  مرکزِ علم و خدمت · ڈجکوٹ
                </p>
                <h3 className="mt-1 text-xl font-bold text-[#064E3B] leading-[2.1]">
                  اسپائر کالج ڈجکوٹ اور گردونواح کے دیہات
                </h3>
                <p className="mt-2 text-sm text-[#4A5C56] leading-[2.25]">
                  تعلیمی اداروں کی ترقی، مستحق طلباء کے وظائف، اور دیہی علاقوں میں پینے کے صاف پانی و شمسی توانائی کے منصوبوں کی براہِ راست نگرانی۔
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
