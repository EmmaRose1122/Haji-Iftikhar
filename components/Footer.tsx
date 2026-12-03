import Link from 'next/link';

interface FooterProps {
  fullName: string;
  subtitle: string;
}

export default function Footer({ fullName, subtitle }: FooterProps) {
  return (
    <footer className="relative overflow-hidden bg-[#0F1E2E] text-[#FBF9F5] architectural-grid-dark">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0F1E2E]/92 to-[#09131D]/98"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
        {/* Dignified Closing Quote */}
        <div className="max-w-3xl mx-auto text-center pb-12 border-b border-white/12">
          <div
            aria-hidden="true"
            className="w-16 h-[1.5px] bg-[#D4BA7A] mx-auto mb-6"
          />
          <blockquote className="text-2xl sm:text-3xl font-bold text-[#FBF9F5] leading-[2.25] text-balance">
            ”یہ صرف اعداد و شمار نہیں... یہ ان ہزاروں چہروں کی مسکراہٹیں اور خاموش دعائیں ہیں“
          </blockquote>
          <p className="mt-4 text-sm sm:text-base text-[#D4BA7A] leading-[2.1]">
            {fullName} — {subtitle}
          </p>
        </div>

        {/* Bottom Quiet Copyright & Site Links (NO social links) */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#BAC6D2]">
          <p className="leading-[2.1] text-center sm:text-right">
            © {new Date().getFullYear()} {fullName} — ڈجکوٹ۔ جملہ حقوق محفوظ ہیں۔
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <a href="#gallery" className="hover:text-[#D4BA7A] transition-colors leading-[2]">
              میڈیا گیلری
            </a>
            <a href="#about" className="hover:text-[#D4BA7A] transition-colors leading-[2]">
              تعارف
            </a>
            <a href="#business" className="hover:text-[#D4BA7A] transition-colors leading-[2]">
              بزنس معلومات
            </a>
            <a href="#projects" className="hover:text-[#D4BA7A] transition-colors leading-[2]">
              فلاحی منصوبے
            </a>
            <a href="#water" className="hover:text-[#D4BA7A] transition-colors leading-[2]">
              سولر ٹیوب ویلز
            </a>
            <Link
              href="/admin"
              className="text-[#D4BA7A]/90 hover:text-white transition-colors leading-[2]"
            >
              ایڈمن پینل
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
