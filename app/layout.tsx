import type { Metadata } from 'next';
import { Noto_Nastaliq_Urdu, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const notoNastaliqUrdu = Noto_Nastaliq_Urdu({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-nastaliq',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'حاجی افتخار حسین باؤ — فلاحی و تعلیمی خدمات | ڈائریکٹر اسپائر کالج ڈجکوٹ',
  description:
    'حاجی افتخار حسین باؤ (ڈائریکٹر اسپائر کالج ڈجکوٹ) کی تعلیمی، دینی، فلاحی اور سولر ٹیوب ویل خدمات کا جامع پورٹ فولیو۔',
  openGraph: {
    title: 'حاجی افتخار حسین باؤ — فلاحی و تعلیمی خدمات',
    description:
      'حاجی افتخار حسین باؤ (ڈائریکٹر اسپائر کالج ڈجکوٹ) کی تعلیمی، دینی، فلاحی اور سولر ٹیوب ویل خدمات کا جامع پورٹ فولیو۔',
    type: 'website',
    locale: 'ur_PK',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'حاجی افتخار حسین باؤ — فلاحی و تعلیمی خدمات',
    description:
      'حاجی افتخار حسین باؤ (ڈائریکٹر اسپائر کالج ڈجکوٹ) کی تعلیمی، دینی، فلاحی اور سولر ٹیوب ویل خدمات کا جامع پورٹ فولیو۔',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ur"
      dir="rtl"
      className={`${notoNastaliqUrdu.variable} ${plusJakartaSans.variable}`}
    >
      <body
        suppressHydrationWarning
        className="font-urdu bg-[#FAF8F5] text-[#1A2421] antialiased selection:bg-[#064E3B] selection:text-white overflow-x-hidden"
      >
        {children}
      </body>
    </html>
  );
}
