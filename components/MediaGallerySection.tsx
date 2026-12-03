'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Pause,
  Play,
  X,
} from 'lucide-react';
import SafeImage from '@/components/SafeImage';
import { PROJECT_CATEGORY_META } from '@/data/initialData';
import { filterMediaByType, parseVideoEmbed } from '@/lib/portfolio-utils';
import type { MediaGalleryItem, MediaType } from '@/types/portfolio';

interface MediaGallerySectionProps {
  items: MediaGalleryItem[];
}

type GalleryFilter = 'all' | MediaType;

const GALLERY_TABS: Array<{ id: GalleryFilter; labelUr: string }> = [
  { id: 'all', labelUr: 'سب میڈیا' },
  { id: 'photo', labelUr: 'تصاویر' },
  { id: 'video', labelUr: 'ویڈیوز' },
];

export default function MediaGallerySection({ items }: MediaGallerySectionProps) {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [sliderIndex, setSliderIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isSliderHovered, setIsSliderHovered] = useState(false);

  const filteredItems = useMemo(
    () => filterMediaByType(items, filter),
    [items, filter]
  );

  const safeSliderIndex =
    filteredItems.length > 0 ? sliderIndex % filteredItems.length : 0;

  const prevSlideIndex =
    filteredItems.length > 1
      ? (safeSliderIndex - 1 + filteredItems.length) % filteredItems.length
      : null;
  const nextSlideIndex =
    filteredItems.length > 1
      ? (safeSliderIndex + 1) % filteredItems.length
      : null;

  const currentSlide =
    filteredItems.length > 0 ? filteredItems[safeSliderIndex] : null;

  const activeItem =
    selectedIndex !== null && filteredItems[selectedIndex]
      ? filteredItems[selectedIndex]
      : null;

  const activeVideoEmbed = useMemo(() => {
    if (!activeItem || activeItem.media_type !== 'video') return null;
    return parseVideoEmbed(activeItem.media_url);
  }, [activeItem]);

  const goToNextSlide = useCallback(() => {
    if (filteredItems.length <= 1) return;
    setSliderIndex((prev) => (prev + 1) % filteredItems.length);
  }, [filteredItems.length]);

  const goToPrevSlide = useCallback(() => {
    if (filteredItems.length <= 1) return;
    setSliderIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
  }, [filteredItems.length]);

  // Auto-advance 3D slider when active, unhovered, and lightbox closed
  useEffect(() => {
    if (!isAutoPlaying || isSliderHovered || selectedIndex !== null || filteredItems.length <= 1) {
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setSliderIndex((prev) => (prev + 1) % filteredItems.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isSliderHovered, selectedIndex, filteredItems.length]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, filteredItems.length]);

  const photoCount = useMemo(
    () => items.filter((item) => item.media_type === 'photo').length,
    [items]
  );
  const videoCount = useMemo(
    () => items.filter((item) => item.media_type === 'video').length,
    [items]
  );

  const getPreviewSrc = (item: MediaGalleryItem) =>
    item.media_type === 'video'
      ? item.thumbnail_url || '/images/solar-tubewell.jpg'
      : item.media_url;

  return (
    <section
      id="gallery"
      className="scroll-mt-20 py-16 sm:py-22 bg-[#F1EBE0] border-b border-[#DED5C3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div className="text-right">
            <div className="inline-flex items-center gap-3 mb-3">
              <span aria-hidden="true" className="w-8 h-[2px] bg-[#C8A252]" />
              <span className="text-sm font-semibold text-[#8F6D26] leading-[2]">
                تصویری و ویڈیو جھلکیاں
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0B1626] leading-[2]">
              میڈیا گیلری
            </h2>
          </div>

          {/* Filter Tabs (shown whenever videos are present alongside photos) */}
          {videoCount > 0 && (
            <div
              role="tablist"
              aria-label="میڈیا گیلری فلٹر"
              className="inline-flex items-center gap-1.5 p-1.5 bg-white border border-[#DED5C3] rounded-xl self-start md:self-auto shadow-sm"
            >
              {GALLERY_TABS.map((tab) => {
                const isActive = filter === tab.id;
                const count =
                  tab.id === 'all'
                    ? items.length
                    : tab.id === 'photo'
                    ? photoCount
                    : videoCount;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setFilter(tab.id);
                      setSliderIndex(0);
                      setSelectedIndex(null);
                    }}
                    className={`relative px-4 py-1.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 leading-[2] ${
                      isActive
                        ? 'text-[#FAF7F1]'
                        : 'text-[#2D3B4A] hover:text-[#0B1626]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeGalleryFilterTab"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 bg-[#0B1626] rounded-lg shadow-sm"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      <span>{tab.labelUr}</span>
                      <span
                        className={`font-latin tabular-nums text-xs ${
                          isActive ? 'text-[#E6CA82]' : 'text-[#5C6B7A]'
                        }`}
                      >
                        ({count})
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {filteredItems.length === 0 ? (
          <div className="bg-white border border-[#DED5C3] rounded-2xl p-12 text-center">
            <p className="text-lg text-[#4A5866] leading-[2.2]">
              اس سیکشن میں فی الحال کوئی تصویر یا ویڈیو موجود نہیں ہے۔
            </p>
          </div>
        ) : (
          <>
            {/* 3D Perspective Featured Image Slider Stage */}
            {currentSlide && (
              <div
                data-testid="media-slider-stage"
                onMouseEnter={() => setIsSliderHovered(true)}
                onMouseLeave={() => setIsSliderHovered(false)}
                className="mb-12 rounded-3xl bg-[#0B1626] border border-[#E6CA82]/40 p-4 sm:p-8 shadow-[0_30px_64px_-22px_rgba(7,15,28,0.7)] architectural-grid-dark overflow-hidden"
              >
                {/* 3D Coverflow Viewport */}
                <div className="stage-3d-perspective grid grid-cols-1 lg:grid-cols-12 items-center gap-4 lg:gap-6">
                  {/* Right Wing Preview (in RTL this sits to the right = previous slide) */}
                  {prevSlideIndex !== null && filteredItems[prevSlideIndex] && (
                    <button
                      type="button"
                      onClick={goToPrevSlide}
                      aria-label={`پچھلی تصویر: ${filteredItems[prevSlideIndex].title}`}
                      className="hidden lg:block lg:col-span-2 group relative aspect-[3/4] rounded-2xl overflow-hidden border border-[#E6CA82]/30 bg-[#09121F] shadow-xl opacity-75 hover:opacity-100 transition-all"
                      style={{
                        transform: 'rotateY(-20deg) scale(0.92)',
                        transformStyle: 'preserve-3d',
                      }}
                    >
                      <SafeImage
                        key={`prev-${filteredItems[prevSlideIndex].id}`}
                        src={getPreviewSrc(filteredItems[prevSlideIndex])}
                        alt={filteredItems[prevSlideIndex].title}
                        priority
                        sizes="220px"
                        className="object-cover object-top"
                        fallbackTitle={filteredItems[prevSlideIndex].title}
                      />
                      <div className="absolute inset-0 bg-[#0B1626]/35 group-hover:bg-[#0B1626]/10 transition-colors flex items-center justify-center">
                        <span className="w-10 h-10 rounded-full bg-[#0B1626]/85 border border-[#E6CA82]/60 text-[#E6CA82] flex items-center justify-center">
                          <ChevronRight className="w-5 h-5" aria-hidden="true" />
                        </span>
                      </div>
                    </button>
                  )}

                  {/* Center Active 3D Hero Slide */}
                  <div
                    className={
                      prevSlideIndex !== null
                        ? 'lg:col-span-8'
                        : 'lg:col-span-12 max-w-4xl mx-auto w-full'
                    }
                  >
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentSlide.id}
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="relative rounded-2xl overflow-hidden bg-[#08111E] border border-[#E6CA82]/60 shadow-[0_26px_54px_-16px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(230,202,130,0.3)]"
                      >
                        {/* Clean uncropped frame over radial deep sapphire ambient stage */}
                        <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-[radial-gradient(ellipse_at_center,#173052_0%,#070F1B_100%)] p-2 sm:p-3">
                          <div className="relative w-full h-full rounded-xl overflow-hidden">
                            <SafeImage
                              src={getPreviewSrc(currentSlide)}
                              alt={currentSlide.title}
                              priority
                              sizes="(max-width: 1024px) 100vw, 800px"
                              className="object-contain"
                              fallbackTitle={currentSlide.title}
                            />
                          </div>

                          {/* Expand / Lightbox trigger floating top-left */}
                          <button
                            type="button"
                            onClick={() => setSelectedIndex(safeSliderIndex)}
                            aria-label="موجودہ تصویر بڑی اسکرین پر کھولیں"
                            className="absolute top-3 left-3 sm:top-4 sm:left-4 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B1626]/90 hover:bg-[#142740] border border-[#E6CA82]/50 text-[#FAF7F1] text-xs font-medium backdrop-blur-sm transition-colors whitespace-nowrap shrink-0 shadow-md"
                          >
                            <Expand className="w-3.5 h-3.5 text-[#E6CA82]" aria-hidden="true" />
                            <span>بڑی تصویر</span>
                          </button>
                        </div>

                        {/* Slide Caption Bar */}
                        <div className="px-5 py-4 sm:px-6 sm:py-5 bg-gradient-to-l from-[#12253E] to-[#0B1626] border-t border-[#E6CA82]/25 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-right">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 text-xs text-[#E6CA82] font-semibold leading-[2]">
                              <span>
                                {currentSlide.media_type === 'video' ? 'ویڈیو' : 'تصویر'}
                              </span>
                              <span aria-hidden="true" className="text-white/30">
                                ·
                              </span>
                              <span className="text-[#CBD6E2] font-normal">
                                {PROJECT_CATEGORY_META[currentSlide.category]?.labelUr ??
                                  'فلاحی خدمات'}
                              </span>
                            </div>
                            <h3 className="text-lg sm:text-xl font-bold text-white leading-[2.1]">
                              {currentSlide.title}
                            </h3>
                            {currentSlide.caption && (
                              <p className="text-sm text-[#BAC7D4] leading-[2.1]">
                                {currentSlide.caption}
                              </p>
                            )}
                          </div>

                          <div
                            dir="ltr"
                            className="font-latin tabular-nums text-xs font-semibold text-[#E6CA82] whitespace-nowrap shrink-0"
                          >
                            {String(safeSliderIndex + 1).padStart(2, '0')} /{' '}
                            {String(filteredItems.length).padStart(2, '0')}
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Left Wing Preview (in RTL this sits to the left = next slide) */}
                  {nextSlideIndex !== null && filteredItems[nextSlideIndex] && (
                    <button
                      type="button"
                      onClick={goToNextSlide}
                      aria-label={`اگلی تصویر: ${filteredItems[nextSlideIndex].title}`}
                      className="hidden lg:block lg:col-span-2 group relative aspect-[3/4] rounded-2xl overflow-hidden border border-[#E6CA82]/25 bg-[#09121F] shadow-xl opacity-65 hover:opacity-95 transition-all"
                      style={{
                        transform: 'rotateY(20deg) scale(0.92)',
                        transformStyle: 'preserve-3d',
                      }}
                    >
                      <SafeImage
                        key={`next-${filteredItems[nextSlideIndex].id}`}
                        src={getPreviewSrc(filteredItems[nextSlideIndex])}
                        alt={filteredItems[nextSlideIndex].title}
                        priority
                        sizes="220px"
                        className="object-cover object-top"
                        fallbackTitle={filteredItems[nextSlideIndex].title}
                      />
                      <div className="absolute inset-0 bg-[#0B1626]/40 group-hover:bg-[#0B1626]/15 transition-colors flex items-center justify-center">
                        <span className="w-10 h-10 rounded-full bg-[#0B1626]/85 border border-[#E6CA82]/50 text-[#E6CA82] flex items-center justify-center">
                          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                        </span>
                      </div>
                    </button>
                  )}
                </div>

                {/* Slider Transport Controls & Quick Dot Progress */}
                {filteredItems.length > 1 && (
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={goToPrevSlide}
                        aria-label="پچھلی سلائیڈ"
                        className="w-10 h-10 rounded-xl bg-[#162C47] hover:bg-[#1E3B5E] border border-[#E6CA82]/35 text-[#FAF7F1] flex items-center justify-center transition-colors"
                      >
                        <ChevronRight className="w-5 h-5" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={goToNextSlide}
                        aria-label="اگلی سلائیڈ"
                        className="w-10 h-10 rounded-xl bg-[#162C47] hover:bg-[#1E3B5E] border border-[#E6CA82]/35 text-[#FAF7F1] flex items-center justify-center transition-colors"
                      >
                        <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => setIsAutoPlaying((prev) => !prev)}
                        aria-label={isAutoPlaying ? 'سلائیڈ شو روکیں' : 'سلائیڈ شو چلائیں'}
                        className="inline-flex items-center gap-2 px-3.5 h-10 rounded-xl bg-[#162C47] hover:bg-[#1E3B5E] border border-[#E6CA82]/35 text-xs font-medium text-[#E6CA82] transition-colors whitespace-nowrap shrink-0"
                      >
                        {isAutoPlaying ? (
                          <>
                            <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>سلائیڈ رُکیں</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>سلائیڈر چلائیں</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Slide Selector Dots */}
                    <div
                      role="group"
                      aria-label="سلائیڈ منتخب کریں"
                      className="flex flex-wrap items-center gap-1.5"
                    >
                      {filteredItems.map((slide, idx) => {
                        const isSelected = idx === safeSliderIndex;
                        return (
                          <button
                            key={slide.id}
                            type="button"
                            onClick={() => setSliderIndex(idx)}
                            aria-label={`سلائیڈ ${idx + 1}: ${slide.title}`}
                            aria-current={isSelected ? 'true' : undefined}
                            className={`h-2.5 rounded-full transition-all ${
                              isSelected
                                ? 'w-7 bg-[#E6CA82]'
                                : 'w-2.5 bg-white/25 hover:bg-white/50'
                            }`}
                          />
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Complete 3D Elevated Photo Grid Below Slider */}
            <motion.div
              key={filter}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              data-testid="media-gallery-grid"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {filteredItems.map((item, idx) => {
                const categoryLabel =
                  PROJECT_CATEGORY_META[item.category]?.labelUr ?? 'فلاحی خدمات';
                const previewSrc = getPreviewSrc(item);
                const isHighlighted = idx === safeSliderIndex;

                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setSliderIndex(idx);
                        setSelectedIndex(idx);
                      }}
                      aria-label={`${item.title} کھولیں`}
                      className={`group w-full h-full text-right rounded-2xl overflow-hidden surface-3d-light flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1626] ${
                        isHighlighted ? 'ring-2 ring-[#C8A252]' : ''
                      }`}
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B1626]">
                        <SafeImage
                          src={previewSrc}
                          alt={item.title}
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          fallbackTitle={item.title}
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1626]/65 via-transparent to-transparent opacity-75 group-hover:opacity-90 transition-opacity" />

                        <div className="absolute inset-0 flex items-center justify-center">
                          {item.media_type === 'video' ? (
                            <span className="w-13 h-13 rounded-full bg-[#0B1626]/90 border border-[#E6CA82]/80 text-[#FAF7F1] flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-110">
                              <Play className="w-5 h-5 fill-current" aria-hidden="true" />
                            </span>
                          ) : (
                            <span className="w-10 h-10 rounded-full bg-[#0B1626]/85 border border-[#E6CA82]/70 text-[#FAF7F1] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                              <Expand className="w-4 h-4" aria-hidden="true" />
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="p-4 sm:p-5 flex-1 flex flex-col">
                        <div className="flex items-center gap-2 text-xs text-[#8F6D26] font-semibold leading-[2] mb-1">
                          <span>{item.media_type === 'video' ? 'ویڈیو' : 'تصویر'}</span>
                          <span aria-hidden="true" className="text-[#CBD5E1]">
                            ·
                          </span>
                          <span className="text-[#516070] font-normal">
                            {categoryLabel}
                          </span>
                        </div>
                        <h3 className="text-base sm:text-[17px] font-bold text-[#0B1626] leading-[2.1] group-hover:text-[#193252] transition-colors">
                          {item.title}
                        </h3>
                        {item.caption && (
                          <p className="mt-1 text-xs sm:text-sm text-[#4A5866] leading-[2.15] line-clamp-2">
                            {item.caption}
                          </p>
                        )}
                      </div>
                    </button>
                  </div>
                );
              })}
            </motion.div>
          </>
        )}
      </div>

      {/* Accessible Motion Lightbox Modal */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 bg-[#070E18]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-4xl bg-[#0B1626] border border-[#E6CA82]/40 rounded-2xl overflow-hidden shadow-2xl"
            >
              {/* Top Lightbox Header */}
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/10">
                <div className="text-right min-w-0">
                  <p className="text-base sm:text-lg font-bold text-white leading-[2] truncate">
                    {activeItem.title}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {filteredItems.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedIndex(
                            (selectedIndex - 1 + filteredItems.length) %
                              filteredItems.length
                          )
                        }
                        aria-label="پچھلی تصویر یا ویڈیو"
                        className="w-9 h-9 rounded-lg border border-white/20 text-[#FAF7F1] hover:bg-[#142740] flex items-center justify-center transition-colors"
                      >
                        <ChevronRight className="w-5 h-5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedIndex(
                            (selectedIndex + 1) % filteredItems.length
                          )
                        }
                        aria-label="اگلی تصویر یا ویڈیو"
                        className="w-9 h-9 rounded-lg border border-white/20 text-[#FAF7F1] hover:bg-[#142740] flex items-center justify-center transition-colors"
                      >
                        <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(null)}
                    aria-label="لائٹ باکس بند کریں"
                    className="w-9 h-9 rounded-lg bg-[#E6CA82]/20 hover:bg-[#E6CA82]/35 text-[#FAF7F1] flex items-center justify-center transition-colors"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Media Viewport */}
              <div className="relative aspect-[16/10] w-full bg-black">
                {activeItem.media_type === 'video' ? (
                  activeVideoEmbed?.kind === 'youtube' && activeVideoEmbed.embedUrl ? (
                    <iframe
                      src={activeVideoEmbed.embedUrl}
                      title={activeItem.title}
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : activeVideoEmbed?.kind === 'mp4' && activeVideoEmbed.embedUrl ? (
                    <video
                      src={activeVideoEmbed.embedUrl}
                      controls
                      className="w-full h-full object-contain bg-black"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[#E6CA82] p-6 text-center">
                      <p className="text-base leading-[2.2]">
                        یہ ویڈیو لنک درست نہیں ہے۔ ایڈمن پینل سے درست YouTube یا MP4 لنک شامل کریں۔
                      </p>
                    </div>
                  )
                ) : (
                  <SafeImage
                    src={activeItem.media_url}
                    alt={activeItem.title}
                    sizes="(max-width: 1024px) 100vw, 900px"
                    className="object-contain"
                    fallbackTitle={activeItem.title}
                  />
                )}
              </div>

              {/* Caption Footer */}
              {activeItem.caption && (
                <div className="px-6 py-4 bg-[#0B1626] border-t border-white/10 text-right">
                  <p className="text-sm sm:text-base text-[#E2E8F0] leading-[2.25]">
                    {activeItem.caption}
                  </p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
