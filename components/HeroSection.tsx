'use client';

import { motion } from 'motion/react';
import { ArrowDownLeft, Images } from 'lucide-react';
import SafeImage from '@/components/SafeImage';
import type { ProfileSettings } from '@/types/portfolio';

interface HeroSectionProps {
  profile: ProfileSettings;
}

export default function HeroSection({ profile }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#FAF8F5] islamic-pattern-light border-b border-[#064E3B]/10"
    >
      {/* Subtle radial ivory veil so typography remains effortlessly legible */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(250,248,245,0.92)_0%,rgba(250,248,245,0.68)_55%,rgba(243,239,231,0.88)_100%)]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Right side in RTL: Editorial Headline & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start text-right"
          >
            {/* Editorial kicker with delicate gold rule (no pill enclosure) */}
            <div className="inline-flex items-center gap-3 mb-4">
              <span aria-hidden="true" className="w-8 h-[1.5px] bg-[#D4AF37]" />
              <span className="text-sm sm:text-[15px] font-semibold text-[#B8860B] leading-[2]">
                {profile.badge_text}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-[#064E3B] leading-[1.9] sm:leading-[1.95] text-balance mb-3">
              {profile.full_name}
            </h1>

            <p className="text-xl sm:text-2xl font-medium text-[#1F3A32] leading-[2.1] mb-5">
              {profile.subtitle}
            </p>

            <div aria-hidden="true" className="w-24 h-[1px] bg-[#D4AF37]/70 mb-6" />

            <p className="text-base sm:text-lg text-[#3D4E48] leading-[2.35] max-w-2xl mb-9">
              {profile.tagline}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
              <a
                href="#projects"
                className="w-full sm:w-auto justify-center inline-flex items-center gap-2.5 px-7 py-3 bg-[#064E3B] hover:bg-[#047857] text-[#FAF8F5] text-base font-medium rounded-xl transition-colors shadow-sm whitespace-nowrap shrink-0 leading-[2]"
              >
                <span>فلاحی خدمات دیکھیں</span>
                <ArrowDownLeft className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
              </a>

              <a
                href="#gallery"
                className="w-full sm:w-auto justify-center inline-flex items-center gap-2.5 px-7 py-3 bg-white hover:bg-[#F3EFE7] text-[#064E3B] border border-[#064E3B]/20 hover:border-[#D4AF37] text-base font-medium rounded-xl transition-colors whitespace-nowrap shrink-0 leading-[2]"
              >
                <Images className="w-4 h-4 text-[#B8860B]" aria-hidden="true" />
                <span>میڈیا گیلری</span>
              </a>
            </div>
          </motion.div>

          {/* Left side in RTL: Dignified Arched Emerald & Gold Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[390px]">
              {/* Subtle outer emerald architectural arch accent */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-t-[13rem] rounded-b-3xl border border-[#D4AF37]/45 pointer-events-none"
              />

              {/* Primary Arched Frame */}
              <div className="relative rounded-t-[12.5rem] rounded-b-2xl bg-[#064E3B] p-2.5 shadow-[0_24px_60px_-20px_rgba(6,78,59,0.28)]">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[11.8rem] rounded-b-xl border border-[#D4AF37]/50 bg-[#042F25]">
                  <SafeImage
                    src={profile.profile_image_url}
                    alt={`${profile.full_name} — ${profile.subtitle}`}
                    priority
                    sizes="(max-width: 1024px) 380px, 400px"
                    className="object-cover object-center"
                    fallbackTitle={profile.full_name}
                  />

                  {/* Subtle bottom scrim with dignified caption */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#042F25]/92 via-[#042F25]/55 to-transparent pt-16 pb-4 px-5 text-center">
                    <p className="text-base font-semibold text-[#FAF8F5] leading-[2]">
                      {profile.full_name}
                    </p>
                    <p className="text-xs sm:text-sm text-[#E8D595] leading-[2]">
                      ڈجکوٹ · ضلع فیصل آباد
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
