'use client';

import { motion } from 'motion/react';
import { BriefcaseBusiness, Images } from 'lucide-react';
import SafeImage from '@/components/SafeImage';
import Tilt3DCard from '@/components/Tilt3DCard';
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
      className="relative overflow-hidden bg-[#0B1626] text-[#FAF7F1] architectural-grid-dark border-b border-[#E6CA82]/25"
    >
      {/* Dimensional Ambient Lighting Layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(200,162,82,0.16)_0%,transparent_65%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle,rgba(44,104,173,0.18)_0%,transparent_68%)] blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-18 lg:pb-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Right side in RTL: Executive Identity & Personal Profile Overview */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start text-right"
          >
            {/* Editorial kicker with gold rule */}
            <div className="inline-flex items-center gap-3 mb-4">
              <span aria-hidden="true" className="w-9 h-[2px] bg-gradient-to-l from-[#E6CA82] to-[#9E7B36]" />
              <span className="text-sm sm:text-[15px] font-semibold text-[#E6CA82] tracking-wide leading-[2]">
                {profile.badge_text}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.6rem] font-bold text-white leading-[1.9] sm:leading-[1.95] text-balance mb-3 drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)]">
              {profile.full_name}
            </h1>

            <p className="text-lg sm:text-2xl font-medium text-[#D9E2EC] leading-[2.15] mb-5">
              {profile.subtitle}
            </p>

            <div aria-hidden="true" className="w-28 h-[1.5px] bg-gradient-to-l from-[#E6CA82] to-transparent mb-6" />

            <p className="text-base sm:text-lg text-[#C2CEDB] leading-[2.35] max-w-2xl mb-8">
              {profile.tagline}
            </p>

            {/* 3D Glass Executive Quick-Facts Bar */}
            <div className="w-full rounded-2xl surface-3d-dark p-5 sm:p-6 mb-8 grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-4">
              {PROFILE_HIGHLIGHTS.map((item) => (
                <div key={item.label} className="text-right">
                  <p className="text-xs font-semibold text-[#E6CA82] leading-[2] mb-1">
                    {item.label}
                  </p>
                  <p className="text-sm font-semibold text-white leading-[2.1]">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            {/* 3D Primary Gold & Tactile Secondary Glass Action Buttons */}
            <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href="#business"
                className="btn-3d-gold w-full sm:w-auto justify-center inline-flex items-center gap-2.5 px-7 py-3 text-base font-bold rounded-xl whitespace-nowrap shrink-0 leading-[2]"
              >
                <BriefcaseBusiness className="w-4 h-4 text-[#0B1626]" aria-hidden="true" />
                <span>بزنس معلومات دیکھیں</span>
              </a>

              <a
                href="#gallery"
                className="w-full sm:w-auto justify-center inline-flex items-center gap-2.5 px-7 py-3 bg-[#152A45]/85 hover:bg-[#1C3657] text-[#FAF7F1] border border-[#E6CA82]/40 hover:border-[#E6CA82]/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_12px_24px_-12px_rgba(2,8,16,0.7)] text-base font-medium rounded-xl transition-all whitespace-nowrap shrink-0 leading-[2]"
              >
                <Images className="w-4 h-4 text-[#E6CA82]" aria-hidden="true" />
                <span>میڈیا گیلری و سلائیڈر</span>
              </a>
            </div>
          </motion.div>

          {/* Left side in RTL: Interactive 3D Floating Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[380px] sm:max-w-[420px]">
              {/* Stepped 3D Backplate Depth Shadow */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute inset-0 translate-x-4 translate-y-4 rounded-[1.35rem] bg-gradient-to-br from-[#E6CA82]/35 via-[#183152]/80 to-[#08101C] border border-[#E6CA82]/35 pointer-events-none"
              />

              <Tilt3DCard maxTilt={7} className="rounded-2xl">
                {/* Crisp Beveled Ivory Museum Mat on Sapphire Stage */}
                <div className="relative rounded-2xl bg-gradient-to-b from-[#FFFFFF] via-[#FAF7F1] to-[#EFE8DA] border border-[#E6CA82]/75 p-3.5 shadow-[0_32px_68px_-20px_rgba(2,7,14,0.85),inset_0_1px_0_rgba(255,255,255,1)]">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#0B1626] border border-[#C8A252]/40 shadow-inner">
                    <SafeImage
                      src={profile.profile_image_url}
                      alt={`${profile.full_name} — ${profile.subtitle}`}
                      priority
                      sizes="(max-width: 1024px) 380px, 420px"
                      className="object-cover object-top"
                      fallbackTitle={profile.full_name}
                    />
                  </div>

                  {/* Tactile Engraved Caption Plate cleanly below the portrait */}
                  <div className="pt-3.5 pb-1 px-2 flex items-center justify-between gap-4 border-t border-[#E0D6C4] mt-3">
                    <div className="text-right min-w-0">
                      <p className="text-base font-bold text-[#0B1626] leading-[2] truncate">
                        {profile.full_name}
                      </p>
                      <p className="text-xs text-[#4D5D6E] leading-[2] truncate">
                        ڈائریکٹر اسپائر کالج ڈجکوٹ
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-[#8F6D26] whitespace-nowrap shrink-0 leading-[2]">
                      ڈجکوٹ · فیصل آباد
                    </span>
                  </div>
                </div>
              </Tilt3DCard>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
