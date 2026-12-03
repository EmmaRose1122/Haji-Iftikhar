'use client';

import { motion } from 'motion/react';
import { ArrowDownLeft, BriefcaseBusiness } from 'lucide-react';
import SafeImage from '@/components/SafeImage';
import type { ProfileSettings } from '@/types/portfolio';

interface HeroSectionProps {
  profile: ProfileSettings;
}

const PROFILE_HIGHLIGHTS = [
  { label: 'مرکزی مقام', value: 'ڈجکوٹ · ضلع فیصل آباد' },
  { label: 'بنیادی منصب', value: 'ڈائریکٹر اسپائر کالج ڈجکوٹ' },
  { label: 'کاروباری شعبے', value: 'امپورٹ · کسٹم · تعلیم · تعمیرات' },
];

export default function HeroSection({ profile }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#FBF9F5] architectural-grid-light border-b border-[#E6E0D6]"
    >
      {/* Soft radial alabaster vignette so grid lines remain whisper-quiet */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(251,249,245,0.92)_0%,rgba(251,249,245,0.72)_55%,rgba(243,239,232,0.9)_100%)]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Right side in RTL: Executive Identity & Personal Profile Overview */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start text-right"
          >
            {/* Editorial kicker with brass rule */}
            <div className="inline-flex items-center gap-3 mb-4">
              <span aria-hidden="true" className="w-8 h-[1.5px] bg-[#9A7B3E]" />
              <span className="text-sm sm:text-[15px] font-semibold text-[#7D612C] leading-[2]">
                {profile.badge_text}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-[#0F1E2E] leading-[1.9] sm:leading-[1.95] text-balance mb-3">
              {profile.full_name}
            </h1>

            <p className="text-lg sm:text-2xl font-medium text-[#2A3F54] leading-[2.15] mb-5">
              {profile.subtitle}
            </p>

            <div aria-hidden="true" className="w-24 h-[1px] bg-[#9A7B3E]/70 mb-6" />

            <p className="text-base sm:text-lg text-[#3D4B59] leading-[2.35] max-w-2xl mb-8">
              {profile.tagline}
            </p>

            {/* Unboxed Executive Quick-Facts Strip */}
            <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-4 py-5 border-y border-[#E6E0D6] mb-8">
              {PROFILE_HIGHLIGHTS.map((item) => (
                <div key={item.label} className="text-right">
                  <p className="text-xs font-semibold text-[#7D612C] leading-[2] mb-1.5">
                    {item.label}
                  </p>
                  <p className="text-sm font-semibold text-[#0F1E2E] leading-[2.1]">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Primary & Secondary Action Buttons */}
            <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
              <a
                href="#business"
                className="w-full sm:w-auto justify-center inline-flex items-center gap-2.5 px-7 py-3 bg-[#0F1E2E] hover:bg-[#172B40] text-[#FBF9F5] text-base font-medium rounded-xl transition-colors shadow-sm whitespace-nowrap shrink-0 leading-[2]"
              >
                <BriefcaseBusiness className="w-4 h-4 text-[#D4BA7A]" aria-hidden="true" />
                <span>بزنس معلومات دیکھیں</span>
              </a>

              <a
                href="#projects"
                className="w-full sm:w-auto justify-center inline-flex items-center gap-2.5 px-7 py-3 bg-white hover:bg-[#F3EFE8] text-[#0F1E2E] border border-[#D9D1C5] hover:border-[#9A7B3E] text-base font-medium rounded-xl transition-colors whitespace-nowrap shrink-0 leading-[2]"
              >
                <span>فلاحی خدمات</span>
                <ArrowDownLeft className="w-4 h-4 text-[#9A7B3E]" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Left side in RTL: Museum-Mat Executive Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[380px] sm:max-w-[410px]">
              {/* Subtle architectural outer hairline offset */}
              <div
                aria-hidden="true"
                className="absolute -inset-2.5 rounded-[1.25rem] border border-[#9A7B3E]/30 pointer-events-none"
              />

              {/* Crisp White Museum Mat Frame */}
              <div className="relative rounded-2xl bg-white border border-[#E6E0D6] p-3 shadow-[0_24px_56px_-22px_rgba(15,30,46,0.18)]">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#0F1E2E] border border-[#E6E0D6]">
                  <SafeImage
                    src={profile.profile_image_url}
                    alt={`${profile.full_name} — ${profile.subtitle}`}
                    priority
                    sizes="(max-width: 1024px) 380px, 410px"
                    className="object-cover object-top"
                    fallbackTitle={profile.full_name}
                  />
                </div>

                {/* Dignified Caption Plate cleanly positioned below the portrait */}
                <div className="pt-3.5 pb-1.5 px-2 flex items-center justify-between gap-4 border-t border-[#EFEAE0] mt-3">
                  <div className="text-right min-w-0">
                    <p className="text-base font-bold text-[#0F1E2E] leading-[2] truncate">
                      {profile.full_name}
                    </p>
                    <p className="text-xs text-[#5C6773] leading-[2] truncate">
                      ڈائریکٹر اسپائر کالج ڈجکوٹ
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#7D612C] whitespace-nowrap shrink-0 leading-[2]">
                    ڈجکوٹ · فیصل آباد
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
