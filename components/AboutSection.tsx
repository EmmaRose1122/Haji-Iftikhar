'use client';

import { motion } from 'motion/react';
import SafeImage from '@/components/SafeImage';
import Tilt3DCard from '@/components/Tilt3DCard';
import type { ProfileSettings } from '@/types/portfolio';

interface AboutSectionProps {
  profile: ProfileSettings;
}

const LEADERSHIP_PILLARS = [
  {
    index: '01',
    title: 'بین الاقوامی تجارت و لاجسٹکس',
    body: 'امپورٹ شراکت داری، کسٹم کلیرنس اور چائنہ تا پاکستان کنٹینرز و گڈز ہینڈلنگ میں پیشہ ورانہ مہارت۔',
  },
  {
    index: '02',
    title: 'تعلیم، رہائش اور سفرِ حرمین',
    body: 'اسپائر کالج ڈجکوٹ کی سرپرستی، ٹاؤن ڈویلپمنٹ اور سعودی عرب میں حج و عمرہ زائرین کے لیے ٹرانسپورٹ و ہوٹلز۔',
  },
  {
    index: '03',
    title: 'خاموش فلاح اور عزتِ نفس',
    body: 'ماہانہ راشن کارڈ، بچیوں کی شادیوں کے پیکجز، 11 دیہات میں سولر ٹیوب ویلز اور مستحقین کی باوقار کفالت۔',
  },
];

const DOSSIER_ROWS = [
  { label: 'شخصی نام', value: 'حاجی افتخار حسین باؤ' },
  { label: 'تعلیمی منصب', value: 'ڈائریکٹر اسپائر کالج ڈجکوٹ برانچ' },
  { label: 'تجارتی شعبہ جات', value: 'امپورٹ، کسٹم کلیرنس، چائنہ تا پاکستان کنٹینرز ہینڈلنگ' },
  { label: 'سروسز و ڈویلپمنٹ', value: 'سعودیہ حج عمرہ ٹرانسپورٹ و ہوٹلز · ٹاؤن ڈویلپرز ڈجکوٹ فیصل آباد' },
  { label: 'مرکزی حلقہ', value: 'ڈجکوٹ و ملحقہ دیہات، ضلع فیصل آباد' },
];

export default function AboutSection({ profile }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="scroll-mt-20 py-16 sm:py-22 bg-[#FAF7F1] border-b border-[#DED5C3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Editorial Personal Biography Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 text-right"
          >
            <div className="inline-flex items-center gap-3 mb-3">
              <span aria-hidden="true" className="w-8 h-[2px] bg-[#C8A252]" />
              <span className="text-sm font-semibold text-[#8F6D26] leading-[2]">
                شخصی پروفائل اور قیادت
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#0B1626] leading-[2] text-balance mb-6">
              {profile.bio_heading}
            </h2>

            <p className="text-base sm:text-lg text-[#2C3A4A] leading-[2.4] mb-8">
              {profile.bio_body}
            </p>

            {/* Editorial Pull Quote with burnished gold hairline rules */}
            <blockquote className="py-6 border-y border-[#C8A252]/45 mb-10">
              <p className="text-lg sm:text-xl font-medium text-[#0B1626] leading-[2.3]">
                ”{profile.bio_highlight}“
              </p>
            </blockquote>

            {/* Three 3D Executive Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {LEADERSHIP_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="surface-3d-light rounded-2xl p-5"
                >
                  <span className="font-latin tabular-nums text-xs font-bold tracking-wider text-[#B88F3B]">
                    {pillar.index}
                  </span>
                  <h3 className="mt-1 text-base font-bold text-[#0B1626] leading-[2.1]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4A5866] leading-[2.2]">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* 3D Interactive Executive Dossier Card & Campus Photography */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <Tilt3DCard maxTilt={5} glowColor="rgba(200, 162, 82, 0.14)" className="rounded-2xl">
              <div className="surface-3d-light rounded-2xl overflow-hidden">
                <div className="relative aspect-[16/10] w-full bg-[#0B1626]">
                  <SafeImage
                    src={profile.about_image_url || '/images/aspire-college.jpg'}
                    alt="اسپائر کالج ڈجکوٹ اور پیشہ ورانہ قیادت"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                    fallbackTitle="اسپائر کالج ڈجکوٹ"
                  />
                </div>

                <div className="p-6 sm:p-7 text-right">
                  <div className="flex items-start justify-between gap-3 pb-4 mb-2 border-b border-[#EFE8DA]">
                    <div>
                      <p className="text-xs font-semibold text-[#8F6D26] leading-[2] mb-1">
                        پروفائل خلاصہ
                      </p>
                      <h3 className="text-lg font-bold text-[#0B1626] leading-[2.2]">
                        شخصی و پیشہ ورانہ کوائف
                      </h3>
                    </div>
                    <span className="font-latin text-xs font-medium text-[#5C6B7A] whitespace-nowrap shrink-0 pt-1">
                      Executive Profile
                    </span>
                  </div>

                  <dl className="divide-y divide-[#EFE8DA]">
                    {DOSSIER_ROWS.map((row) => (
                      <div key={row.label} className="py-3.5 flex flex-col gap-1">
                        <dt className="text-xs font-semibold text-[#8F6D26] leading-[2]">
                          {row.label}
                        </dt>
                        <dd className="text-sm font-medium text-[#142030] leading-[2.2]">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </Tilt3DCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
