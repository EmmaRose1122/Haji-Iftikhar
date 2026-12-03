'use client';

import { useState } from 'react';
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

  return (
    <header className="sticky top-0 z-40 bg-[#FBF9F5]/95 backdrop-blur-md border-b border-[#E6E0D6]">
      {/* Subtle antique brass reading progress rule */}
      <motion.div
        aria-hidden="true"
        className="h-[2px] bg-gradient-to-l from-[#0F1E2E] via-[#9A7B3E] to-[#D4BA7A] origin-right"
        style={{ scaleX }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line executive wordmark */}
        <a
          href="#top"
          className="text-lg sm:text-xl font-bold text-[#0F1E2E] hover:text-[#1D3550] transition-colors whitespace-nowrap shrink-0 leading-[2]"
        >
          {brandName}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="بنیادی نیویگیشن"
          className="hidden md:flex items-center gap-6 lg:gap-8 text-[15px] font-medium text-[#3D4B59]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-2 hover:text-[#0F1E2E] transition-colors whitespace-nowrap shrink-0 leading-[2] after:content-[''] after:absolute after:bottom-1 after:right-0 after:w-0 after:h-[1.5px] after:bg-[#9A7B3E] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single discrete Admin action + Mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/admin"
            aria-label="ایڈمن پینل"
            className="inline-flex items-center gap-2 px-4 py-1.5 text-sm font-medium text-[#0F1E2E] bg-white hover:bg-[#F3EFE8] border border-[#D9D1C5] hover:border-[#9A7B3E] rounded-lg transition-colors whitespace-nowrap shrink-0 leading-[1.9]"
          >
            <Shield className="w-3.5 h-3.5 text-[#9A7B3E]" aria-hidden="true" />
            <span>ایڈمن</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'مینو بند کریں' : 'مینو کھولیں'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#0F1E2E] hover:bg-[#0F1E2E]/6 transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            aria-label="موبائل نیویگیشن"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="md:hidden border-t border-[#E6E0D6] bg-[#FBF9F5] px-6 py-4"
          >
            <ul className="flex flex-col divide-y divide-[#E6E0D6]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-3 text-base text-[#1A2530] hover:text-[#0F1E2E] leading-[2.1]"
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
