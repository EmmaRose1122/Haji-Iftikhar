'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Menu, Shield, X } from 'lucide-react';

interface NavbarProps {
  brandName: string;
}

const NAV_LINKS = [
  { href: '#gallery', label: 'میڈیا گیلری' },
  { href: '#about', label: 'تعارف' },
  { href: '#business', label: 'بزنس معلومات' },
  { href: '#projects', label: 'فلاحی منصوبے' },
  { href: '#water', label: 'سولر ٹیوب ویلز' },
];

export default function Navbar({ brandName }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 bg-gradient-to-l from-[#122C4D] via-[#1B406D] to-[#0F243F] backdrop-blur-md border-b-2 border-[#C8A252]/75 shadow-[0_10px_30px_-12px_rgba(3,9,18,0.8)]">
      {/* Warm Champagne Gold Scroll Progress Bar */}
      <motion.div
        aria-hidden="true"
        className="h-[3px] bg-gradient-to-l from-[#C8A252] via-[#F7E09E] to-[#FFFFFF] origin-right"
        style={{ scaleX }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] sm:h-[80px] lg:h-[86px] flex items-center justify-between gap-4 sm:gap-6 lg:gap-8">
        {/* Zone 1: Prominent Single-Line Executive Brand Name */}
        <a
          href="#top"
          className="text-[20px] sm:text-[24px] lg:text-[28px] xl:text-[30px] font-bold text-[#F6DA8D] hover:text-white transition-colors whitespace-nowrap shrink-0 truncate max-w-[54vw] sm:max-w-none leading-[2] drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]"
        >
          {brandName}
        </a>

        {/* Zone 2: Enlarged Single-Line Desktop Navigation Links */}
        <nav
          aria-label="بنیادی نیویگیشن"
          className="hidden lg:flex items-center gap-6 xl:gap-8 text-[17px] xl:text-[18.5px] font-semibold text-[#FAF7F1]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-2 hover:text-[#F6DA8D] transition-colors whitespace-nowrap shrink-0 leading-[2] after:content-[''] after:absolute after:bottom-0.5 after:right-0 after:w-0 after:h-[2px] after:bg-[#F6DA8D] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Distinct Burnished Gold Admin CTA + Responsive Mobile Toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <Link
            href="/admin"
            aria-label="ایڈمن پینل"
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-1.5 sm:py-2 text-xs sm:text-[15px] font-bold text-[#091524] bg-gradient-to-b from-[#F0D589] to-[#C89D42] hover:brightness-105 border border-[#FFF2C9]/70 rounded-xl shadow-[inset_0_1px_0_rgba(255,252,238,0.75),0_8px_18px_-8px_rgba(0,0,0,0.55)] transition-all whitespace-nowrap shrink-0 leading-[1.9]"
          >
            <Shield className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#091524]" aria-hidden="true" />
            <span>ایڈمن</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'مینو بند کریں' : 'مینو کھولیں'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#F6DA8D]/45 bg-[#0D213A]/85 text-[#F6DA8D] hover:bg-[#16365E] transition-colors shrink-0"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            aria-label="موبائل نیویگیشن"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="lg:hidden border-t border-[#F6DA8D]/30 bg-gradient-to-b from-[#122D4E] to-[#0B1B30] px-5 py-4 max-h-[calc(100vh-80px)] overflow-y-auto shadow-2xl"
          >
            <ul className="flex flex-col divide-y divide-white/10">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-3.5 px-3 rounded-xl text-lg font-semibold text-[#FAF7F1] hover:text-[#F6DA8D] hover:bg-[#1B406D]/60 transition-colors leading-[2.1]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
