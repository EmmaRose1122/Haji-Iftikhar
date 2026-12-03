'use client';

import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, Play, X } from 'lucide-react';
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
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredItems = useMemo(
    () => filterMediaByType(items, filter),
    [items, filter]
  );

  const activeItem =
    selectedIndex !== null && filteredItems[selectedIndex]
      ? filteredItems[selectedIndex]
      : null;

  const activeVideoEmbed = useMemo(() => {
    if (!activeItem || activeItem.media_type !== 'video') return null;
    return parseVideoEmbed(activeItem.media_url);
  }, [activeItem]);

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

  return (
    <section
      id="gallery"
      className="scroll-mt-20 py-16 sm:py-22 bg-[#F3EFE8] border-b border-[#E6E0D6]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div className="text-right">
            <div className="inline-flex items-center gap-3 mb-3">
              <span aria-hidden="true" className="w-7 h-[1.5px] bg-[#9A7B3E]" />
              <span className="text-sm font-semibold text-[#7D612C] leading-[2]">
                تصویری و ویڈیو جھلکیاں
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F1E2E] leading-[2]">
              میڈیا گیلری
            </h2>
          </div>

          {/* Filter Tabs (shown whenever videos are present alongside photos) */}
          {videoCount > 0 && (
            <div
              role="tablist"
              aria-label="میڈیا گیلری فلٹر"
              className="inline-flex items-center gap-1.5 p-1.5 bg-white border border-[#E6E0D6] rounded-xl self-start md:self-auto"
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
                      setSelectedIndex(null);
                    }}
                    className={`relative px-4 py-1.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 leading-[2] ${
                      isActive
                        ? 'text-[#FBF9F5]'
                        : 'text-[#303E4C] hover:text-[#0F1E2E]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeGalleryFilterTab"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 bg-[#0F1E2E] rounded-lg shadow-sm"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      <span>{tab.labelUr}</span>
                      <span
                        className={`font-latin tabular-nums text-xs ${
                          isActive ? 'text-[#D4BA7A]' : 'text-[#647280]'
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

        {/* Media Grid */}
        {filteredItems.length === 0 ? (
          <div className="bg-white border border-[#E6E0D6] rounded-2xl p-12 text-center">
            <p className="text-lg text-[#4A5866] leading-[2.2]">
              اس سیکشن میں فی الحال کوئی تصویر یا ویڈیو موجود نہیں ہے۔
            </p>
          </div>
        ) : (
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
              const previewSrc =
                item.media_type === 'video'
                  ? item.thumbnail_url || '/images/solar-tubewell.jpg'
                  : item.media_url;

              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    aria-label={`${item.title} کھولیں`}
                    className="group w-full text-right bg-white rounded-2xl border border-[#E6E0D6] hover:border-[#9A7B3E]/70 overflow-hidden shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F1E2E]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0F1E2E]">
                      <SafeImage
                        src={previewSrc}
                        alt={item.title}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        fallbackTitle={item.title}
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-[#0F1E2E]/65 via-transparent to-transparent opacity-75 group-hover:opacity-90 transition-opacity" />

                      <div className="absolute inset-0 flex items-center justify-center">
                        {item.media_type === 'video' ? (
                          <span className="w-14 h-14 rounded-full bg-[#0F1E2E]/90 border border-[#D4BA7A]/80 text-[#FBF9F5] flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-110">
                            <Play className="w-6 h-6 fill-current" aria-hidden="true" />
                          </span>
                        ) : (
                          <span className="w-11 h-11 rounded-full bg-[#0F1E2E]/80 border border-[#D4BA7A]/60 text-[#FBF9F5] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                            <Expand className="w-4 h-4" aria-hidden="true" />
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="p-5 sm:p-6">
                      <div className="flex items-center gap-2 text-xs text-[#7D612C] font-semibold leading-[2] mb-1">
                        <span>{item.media_type === 'video' ? 'ویڈیو' : 'تصویر'}</span>
                        <span aria-hidden="true" className="text-[#CBD5E1]">
                          ·
                        </span>
                        <span className="text-[#5C6773] font-normal">
                          {categoryLabel}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-[#0F1E2E] leading-[2.1] group-hover:text-[#1F3A56] transition-colors">
                        {item.title}
                      </h3>
                      {item.caption && (
                        <p className="mt-1.5 text-sm text-[#4A5866] leading-[2.2] line-clamp-2">
                          {item.caption}
                        </p>
                      )}
                    </div>
                  </button>
                </div>
              );
            })}
          </motion.div>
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
            className="fixed inset-0 z-50 bg-[#09131D]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-4xl bg-[#0F1E2E] border border-[#D4BA7A]/35 rounded-2xl overflow-hidden shadow-2xl"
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
                        className="w-9 h-9 rounded-lg border border-white/20 text-[#FBF9F5] hover:bg-[#16293E] flex items-center justify-center transition-colors"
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
                        className="w-9 h-9 rounded-lg border border-white/20 text-[#FBF9F5] hover:bg-[#16293E] flex items-center justify-center transition-colors"
                      >
                        <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(null)}
                    aria-label="لائٹ باکس بند کریں"
                    className="w-9 h-9 rounded-lg bg-[#D4BA7A]/15 hover:bg-[#D4BA7A]/30 text-[#FBF9F5] flex items-center justify-center transition-colors"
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
                    <div className="w-full h-full flex items-center justify-center text-[#D4BA7A] p-6 text-center">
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
                <div className="px-6 py-4 bg-[#0F1E2E] border-t border-white/10 text-right">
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
