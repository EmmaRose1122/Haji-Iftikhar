'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Menu, Shield, X } from 'lucide-react';

interface NavbarProps {
  brandName: string;
}

const NAV_LINKS = [
  { href: '#about', label: 'تعارف' },
  { href: '#projects', label: 'فلاحی منصوبے' },
  { href: '#water', label: 'سولر ٹیوب ویلز' },
  { href: '#gallery', label: 'میڈیا گیلری' },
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
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/92 backdrop-blur-md border-b border-[#064E3B]/10">
      {/* Smooth gold reading progress bar */}
      <motion.div
        aria-hidden="true"
        className="h-[2.5px] bg-gradient-to-l from-[#064E3B] via-[#D4AF37] to-[#B8860B] origin-right"
        style={{ scaleX }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Brand wordmark (single text element) */}
        <a
          href="#top"
          className="text-lg sm:text-xl font-bold text-[#064E3B] hover:text-[#047857] transition-colors whitespace-nowrap shrink-0 leading-[2]"
        >
          {brandName}
        </a>

        {/* Zone 2: Primary single-line navigation links */}
        <nav
          aria-label="بنیادی نیویگیشن"
          className="hidden md:flex items-center gap-7 lg:gap-9 text-[15px] font-medium text-[#2A3A35]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-2 hover:text-[#064E3B] transition-colors whitespace-nowrap shrink-0 leading-[2] after:content-[''] after:absolute after:bottom-1 after:right-0 after:w-0 after:h-[1.5px] after:bg-[#D4AF37] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Subtle discrete Admin link + Mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/admin"
            aria-label="ایڈمن پینل"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 text-sm text-[#064E3B]/80 hover:text-[#064E3B] border border-[#064E3B]/15 hover:border-[#D4AF37] rounded-lg transition-colors whitespace-nowrap shrink-0 leading-[1.9]"
          >
            <Shield className="w-3.5 h-3.5 text-[#B8860B]" aria-hidden="true" />
            <span>ایڈمن</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'مینو بند کریں' : 'مینو کھولیں'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#064E3B] hover:bg-[#064E3B]/8 transition-colors"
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
            className="md:hidden border-t border-[#064E3B]/10 bg-[#FAF8F5] px-6 py-4"
          >
            <ul className="flex flex-col divide-y divide-[#064E3B]/8">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-3 text-base text-[#1A2421] hover:text-[#064E3B] leading-[2.1]"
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
