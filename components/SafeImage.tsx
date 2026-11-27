'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ImageOff } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  priority?: boolean;
  sizes?: string;
  className?: string;
  fallbackTitle?: string;
}

export default function SafeImage({
  src,
  alt,
  fill = true,
  width,
  height,
  priority = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
  className = 'object-cover',
  fallbackTitle,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#064E3B] via-[#043C2E] to-[#042F25] text-[#FAF8F5] p-6 text-center"
      >
        <ImageOff className="w-8 h-8 text-[#D4AF37] mb-3 opacity-80" aria-hidden="true" />
        <p className="text-sm leading-[2.2] text-[#FAF8F5]/90 max-w-xs">
          {fallbackTitle || alt}
        </p>
      </div>
    );
  }

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        referrerPolicy="no-referrer"
        className={className}
        onError={() => setHasError(true)}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width ?? 800}
      height={height ?? 600}
      priority={priority}
      sizes={sizes}
      referrerPolicy="no-referrer"
      className={className}
      onError={() => setHasError(true)}
    />
  );
}
