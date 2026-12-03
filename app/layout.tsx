import type { Metadata } from 'next';
import './globals.css';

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
    <html lang="ur" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body
        suppressHydrationWarning
        className="font-urdu bg-[#FAF7F1] text-[#142030] antialiased selection:bg-[#0B1626] selection:text-[#FAF7F1] overflow-x-hidden"
      >
        {children}
      </body>
    </html>
  );
}
