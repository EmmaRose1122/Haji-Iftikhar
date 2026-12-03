'use client';

import { useState } from 'react';
import { CheckCircle2, Film, ImagePlus, Plus, Trash2, Upload } from 'lucide-react';
import SafeImage from '@/components/SafeImage';
import { PROJECT_CATEGORY_META } from '@/data/initialData';
import { ALLOWED_CATEGORIES, validateMediaInput } from '@/lib/portfolio-utils';
import { getSupabaseClient, uploadImageToSupabase } from '@/lib/supabase';
import type { MediaGalleryItem, MediaType, ProjectCategory } from '@/types/portfolio';

interface MediaManagerProps {
  items: MediaGalleryItem[];
  mode: 'supabase' | 'local';
  authToken: string | null;
  onChange: (items: MediaGalleryItem[]) => void;
}

export default function MediaManager({
  items,
  mode,
  authToken,
  onChange,
}: MediaManagerProps) {
  const [mediaType, setMediaType] = useState<MediaType>('photo');
  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  const [category, setCategory] = useState<ProjectCategory>('welfare');
  const [mediaUrl, setMediaUrl] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [uploading, setUploading] = useState(false);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );

  const uploadSingleFile = async (file: File): Promise<string | null> => {
    if (mode === 'supabase') {
      const result = await uploadImageToSupabase(file, 'gallery');
      if (result.error || !result.url) {
        setFeedback({ type: 'error', text: result.error || 'تصویر اپلوڈ ناکام ہوئی۔' });
        return null;
      }
      return result.url;
    }

    const formData = new FormData();
    formData.append('file', file);
    const res = await fetch('/api/upload', {
      method: 'POST',
      headers: authToken ? { Authorization: `Bearer ${authToken}` } : {},
      body: formData,
    });
    const data = (await res.json()) as { url?: string; error?: string };
    if (!res.ok || !data.url) {
      setFeedback({ type: 'error', text: data.error || 'تصویر اپلوڈ ناکام ہوئی۔' });
      return null;
    }
    return data.url;
  };

  const persistMediaItem = async (payload: {
    title: string;
    caption: string;
    media_type: MediaType;
    media_url: string;
    thumbnail_url: string;
    category: ProjectCategory;
  }): Promise<MediaGalleryItem | null> => {
    if (mode === 'supabase') {
      const supabase = getSupabaseClient();
      if (!supabase) return null;
      const { data, error } = await supabase
        .from('media_gallery')
        .insert(payload)
        .select()
        .single();
      if (error || !data) return null;
      return data as MediaGalleryItem;
    }

    const res = await fetch('/api/portfolio', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
      },
      body: JSON.stringify({ entity: 'media', payload }),
    });
    const data = (await res.json()) as { ok?: boolean; media?: MediaGalleryItem };
    if (!res.ok || !data.ok || !data.media) return null;
    return data.media;
  };

  const handleMultiPhotoUpload = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setFeedback(null);
    setUploading(true);

    try {
      const files = Array.from(fileList);
      // If a single file is selected and user hasn't filled title yet, populate preview URL
      if (files.length === 1) {
        const url = await uploadSingleFile(files[0]);
        if (url) {
          setMediaUrl(url);
          if (!title.trim()) {
            setTitle(files[0].name.replace(/\.[^.]+$/, ''));
          }
          setFeedback({
            type: 'success',
            text: 'تصویر اپلوڈ ہو گئی ہے۔ عنوان و تفصیل چیک کر کے ”گیلری میں شامل کریں“ پر کلک کریں۔',
          });
        }
        return;
      }

      // Batch upload multiple photos directly to gallery
      const added: MediaGalleryItem[] = [];
      for (let i = 0; i < files.length; i += 1) {
        const file = files[i];
        const url = await uploadSingleFile(file);
        if (!url) continue;
        const baseTitle = title.trim()
          ? `${title.trim()} (${i + 1})`
          : file.name.replace(/\.[^.]+$/, '');
        const created = await persistMediaItem({
          title: baseTitle,
          caption: caption.trim(),
          media_type: 'photo',
          media_url: url,
          thumbnail_url: url,
          category,
        });
        if (created) added.push(created);
      }

      if (added.length > 0) {
        onChange([...added, ...items]);
        setTitle('');
        setCaption('');
        setMediaUrl('');
        setFeedback({
          type: 'success',
          text: `${added.length} تصاویر کامیابی سے میڈیا گیلری میں شامل ہو گئیں۔`,
        });
      }
    } finally {
      setUploading(false);
    }
  };

  const handleAddItem = async (event: React.FormEvent) => {
    event.preventDefault();
    setFeedback(null);

    const validation = validateMediaInput({
      title,
      caption,
      media_type: mediaType,
      media_url: mediaUrl,
      thumbnail_url: thumbnailUrl,
      category,
    });

    if (!validation.ok || !validation.data) {
      setFeedback({ type: 'error', text: validation.error || 'درست معلومات درج کریں۔' });
      return;
    }

    setBusy(true);
    try {
      const created = await persistMediaItem(validation.data);
      if (!created) {
        setFeedback({ type: 'error', text: 'میڈیا آئٹم شامل کرنے میں ناکامی ہوئی۔' });
        return;
      }

      onChange([created, ...items]);
      setTitle('');
      setCaption('');
      setMediaUrl('');
      setThumbnailUrl('');
      setFeedback({ type: 'success', text: 'نیا میڈیا آئٹم گیلری میں شامل کر دیا گیا۔' });
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (id: string) => {
    setFeedback(null);
    setBusy(true);
    try {
      if (mode === 'supabase') {
        const supabase = getSupabaseClient();
        if (!supabase) return;
        const { error } = await supabase.from('media_gallery').delete().eq('id', id);
        if (error) {
          setFeedback({ type: 'error', text: 'آئٹم حذف کرنے میں ناکامی ہوئی۔' });
          return;
        }
      } else {
        const res = await fetch(`/api/portfolio?entity=media&id=${encodeURIComponent(id)}`, {
          method: 'DELETE',
          headers: authToken ? { Authorization: `Bearer ${authToken}` } : {},
        });
        if (!res.ok) {
          setFeedback({ type: 'error', text: 'آئٹم حذف کرنے میں ناکامی ہوئی۔' });
          return;
        }
      }

      onChange(items.filter((item) => item.id !== id));
      setFeedback({ type: 'success', text: 'آئٹم میڈیا گیلری سے حذف کر دیا گیا۔' });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-8 text-right">
      {feedback && (
        <div
          role={feedback.type === 'error' ? 'alert' : 'status'}
          className={`p-4 rounded-xl border text-sm leading-[2.1] flex items-center gap-2.5 ${
            feedback.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-red-50 border-red-200 text-red-800'
          }`}
        >
          {feedback.type === 'success' && (
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      {/* Add Photo or Video Form */}
      <form
        onSubmit={handleAddItem}
        className="bg-white rounded-2xl border border-[#0F1E2E]/12 shadow-sm p-6 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0F1E2E]/10 pb-3">
          <h2 className="text-lg font-bold text-[#0F1E2E] leading-[2]">
            گیلری میں تصویر یا ویڈیو شامل کریں{' '}
            <span className="font-latin text-xs font-normal text-[#5C6773]">
              (Upload Photo / Add Video)
            </span>
          </h2>

          <div className="inline-flex items-center gap-1 p-1 bg-white border border-[#0F1E2E]/15 rounded-xl">
            <button
              type="button"
              onClick={() => {
                setMediaType('photo');
                setMediaUrl('');
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors leading-[2] ${
                mediaType === 'photo'
                  ? 'bg-[#0F1E2E] text-white'
                  : 'text-[#2C3B36] hover:text-[#0F1E2E]'
              }`}
            >
              <ImagePlus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>تصویر (Photo)</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMediaType('video');
                setMediaUrl('');
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors leading-[2] ${
                mediaType === 'video'
                  ? 'bg-[#0F1E2E] text-white'
                  : 'text-[#2C3B36] hover:text-[#0F1E2E]'
              }`}
            >
              <Film className="w-3.5 h-3.5" aria-hidden="true" />
              <span>ویڈیو (Video)</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="media-title"
              className="block text-sm font-semibold text-[#1A2530] mb-1 leading-[2]"
            >
              عنوان <span className="font-latin text-xs text-[#647280]">(Title)</span>
            </label>
            <input
              id="media-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="مثال: سولر ٹیوب ویل افتتاح"
              className="w-full px-4 py-2.5 rounded-xl border border-[#0F1E2E]/20 bg-white focus:border-[#0F1E2E] focus:outline-none text-sm leading-[2]"
            />
          </div>

          <div>
            <label
              htmlFor="media-category"
              className="block text-sm font-semibold text-[#1A2530] mb-1 leading-[2]"
            >
              شعبہ <span className="font-latin text-xs text-[#647280]">(Category)</span>
            </label>
            <select
              id="media-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as ProjectCategory)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#0F1E2E]/20 bg-white focus:border-[#0F1E2E] focus:outline-none text-sm leading-[2]"
            >
              {ALLOWED_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {PROJECT_CATEGORY_META[cat].labelUr}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="media-caption"
            className="block text-sm font-semibold text-[#1A2530] mb-1 leading-[2]"
          >
            اردو کیپشن <span className="font-latin text-xs text-[#647280]">(Caption)</span>
          </label>
          <input
            id="media-caption"
            type="text"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="تصویر یا ویڈیو کے بارے میں مختصر تفصیل..."
            className="w-full px-4 py-2.5 rounded-xl border border-[#0F1E2E]/20 bg-white focus:border-[#0F1E2E] focus:outline-none text-sm leading-[2]"
          />
        </div>

        {mediaType === 'photo' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
            <div>
              <label className="block text-sm font-semibold text-[#1A2530] mb-1.5 leading-[2]">
                تصاویر اپلوڈ کریں{' '}
                <span className="font-latin text-xs text-[#647280]">(Single or Multiple)</span>
              </label>
              <label className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-dashed border-[#0F1E2E]/35 hover:border-[#9A7B3E] text-sm font-medium text-[#0F1E2E] cursor-pointer transition-colors leading-[2]">
                <Upload className="w-4 h-4 text-[#7D612C]" aria-hidden="true" />
                <span>
                  {uploading ? 'تصاویر اپلوڈ ہو رہی ہیں...' : 'فائل منتخب کریں (JPG / PNG / WEBP)'}
                </span>
                <input
                  type="file"
                  multiple
                  accept="image/jpeg,image/png,image/webp"
                  disabled={uploading}
                  onChange={(e) => handleMultiPhotoUpload(e.target.files)}
                  className="sr-only"
                />
              </label>
            </div>

            <div>
              <label
                htmlFor="media-photo-url"
                className="block text-sm font-semibold text-[#1A2530] mb-1.5 leading-[2]"
              >
                یا تصویر کا لنک{' '}
                <span className="font-latin text-xs text-[#647280]">(Image URL)</span>
              </label>
              <input
                id="media-photo-url"
                type="text"
                dir="ltr"
                required
                value={mediaUrl}
                onChange={(e) => setMediaUrl(e.target.value)}
                placeholder="/images/mosque-dijkot.jpg"
                className="font-latin w-full px-4 py-2.5 rounded-xl border border-[#0F1E2E]/20 bg-white focus:border-[#0F1E2E] focus:outline-none text-sm text-left"
              />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="media-video-url"
                className="block text-sm font-semibold text-[#1A2530] mb-1 leading-[2]"
              >
                YouTube یا MP4 ویڈیو لنک{' '}
                <span className="font-latin text-xs text-[#647280]">(Video URL)</span>
              </label>
              <input
                id="media-video-url"
                type="url"
                dir="ltr"
                required
                value={mediaUrl}
                onChange={(e) => setMediaUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
                className="font-latin w-full px-4 py-2.5 rounded-xl border border-[#0F1E2E]/20 bg-white focus:border-[#0F1E2E] focus:outline-none text-sm text-left"
              />
            </div>

            <div>
              <label
                htmlFor="media-thumb-url"
                className="block text-sm font-semibold text-[#1A2530] mb-1 leading-[2]"
              >
                تھمب نیل لنک (اختیاری){' '}
                <span className="font-latin text-xs text-[#647280]">(Optional Thumbnail)</span>
              </label>
              <input
                id="media-thumb-url"
                type="text"
                dir="ltr"
                value={thumbnailUrl}
                onChange={(e) => setThumbnailUrl(e.target.value)}
                placeholder="/images/solar-tubewell.jpg"
                className="font-latin w-full px-4 py-2.5 rounded-xl border border-[#0F1E2E]/20 bg-white focus:border-[#0F1E2E] focus:outline-none text-sm text-left"
              />
            </div>
          </div>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={busy || uploading}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#0F1E2E] hover:bg-[#172B40] disabled:opacity-60 text-white font-semibold text-sm transition-colors leading-[2]"
          >
            <Plus className="w-4 h-4 text-[#9A7B3E]" aria-hidden="true" />
            <span>
              {busy ? 'شامل ہو رہا ہے...' : 'گیلری میں شامل کریں (Add to Gallery)'}
            </span>
          </button>
        </div>
      </form>

      {/* Existing Media Items */}
      <div>
        <h3 className="text-lg font-bold text-[#0F1E2E] leading-[2] mb-4">
          موجودہ میڈیا آئٹمز{' '}
          <span className="font-latin tabular-nums text-sm font-semibold text-[#7D612C]">
            ({items.length})
          </span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item) => {
            const thumb =
              item.media_type === 'video'
                ? item.thumbnail_url || '/images/solar-tubewell.jpg'
                : item.media_url;
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-[#0F1E2E]/12 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full bg-[#0F1E2E]">
                    <SafeImage
                      src={thumb}
                      alt={item.title}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs font-semibold text-[#7D612C] leading-[2]">
                      {item.media_type === 'video' ? 'ویڈیو' : 'تصویر'} ·{' '}
                      {PROJECT_CATEGORY_META[item.category]?.labelUr}
                    </p>
                    <p className="text-base font-bold text-[#0F1E2E] leading-[2.1]">
                      {item.title}
                    </p>
                    {item.caption && (
                      <p className="text-xs text-[#4A5C56] leading-[2.1] mt-1 line-clamp-2">
                        {item.caption}
                      </p>
                    )}
                  </div>
                </div>

                <div className="px-4 pb-4 pt-2 border-t border-[#0F1E2E]/8 flex justify-end">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => handleDelete(item.id)}
                    aria-label={`گیلری سے حذف کریں: ${item.title}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-200 text-xs font-medium text-red-700 hover:bg-red-50 transition-colors leading-[2]"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>حذف کریں</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
