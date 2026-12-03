'use client';

import { useState } from 'react';
import { CheckCircle2, Save, Upload } from 'lucide-react';
import SafeImage from '@/components/SafeImage';
import { validateProfileInput } from '@/lib/portfolio-utils';
import { getSupabaseClient, uploadImageToSupabase } from '@/lib/supabase';
import type { ProfileSettings } from '@/types/portfolio';

interface ProfileEditorProps {
  profile: ProfileSettings;
  mode: 'supabase' | 'local';
  authToken: string | null;
  onUpdated: (profile: ProfileSettings) => void;
}

export default function ProfileEditor({
  profile,
  mode,
  authToken,
  onUpdated,
}: ProfileEditorProps) {
  const [form, setForm] = useState<ProfileSettings>(profile);
  const [uploadingSlot, setUploadingSlot] = useState<'profile' | 'about' | null>(null);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );

  const handleImageUpload = async (
    file: File | undefined,
    slot: 'profile' | 'about'
  ) => {
    if (!file) return;
    setFeedback(null);
    setUploadingSlot(slot);

    try {
      let uploadedUrl: string | null = null;

      if (mode === 'supabase') {
        const result = await uploadImageToSupabase(file, 'profile');
        if (result.error || !result.url) {
          setFeedback({ type: 'error', text: result.error || 'اپلوڈ ناکام ہوا۔' });
          return;
        }
        uploadedUrl = result.url;
      } else {
        const formData = new FormData();
        formData.append('file', file);
        const res = await fetch('/api/upload', {
          method: 'POST',
          headers: authToken ? { Authorization: `Bearer ${authToken}` } : {},
          body: formData,
        });
        const data = (await res.json()) as { url?: string; error?: string };
        if (!res.ok || !data.url) {
          setFeedback({ type: 'error', text: data.error || 'تصویر اپلوڈ نہیں ہو سکی۔' });
          return;
        }
        uploadedUrl = data.url;
      }

      setForm((prev) => ({
        ...prev,
        [slot === 'profile' ? 'profile_image_url' : 'about_image_url']: uploadedUrl!,
      }));
      setFeedback({
        type: 'success',
        text: 'تصویر اپلوڈ ہو گئی ہے۔ تبدیلیاں لاگو کرنے کے لیے ”محفوظ کریں“ پر کلک کریں۔',
      });
    } finally {
      setUploadingSlot(null);
    }
  };

  const handleSave = async (event: React.FormEvent) => {
    event.preventDefault();
    setFeedback(null);

    const validation = validateProfileInput(form);
    if (!validation.ok || !validation.data) {
      setFeedback({ type: 'error', text: validation.error || 'درست معلومات درج کریں۔' });
      return;
    }

    setSaving(true);
    try {
      if (mode === 'supabase') {
        const supabase = getSupabaseClient();
        if (!supabase) {
          setFeedback({ type: 'error', text: 'Supabase کنکشن دستیاب نہیں۔' });
          return;
        }

        const payload = {
          ...form,
          id: 'default-profile',
          updated_at: new Date().toISOString(),
        };

        const { error } = await supabase
          .from('profile_settings')
          .upsert(payload, { onConflict: 'id' });

        if (error) {
          setFeedback({ type: 'error', text: 'ڈیٹا بیس میں محفوظ کرنے میں خرابی آئی۔' });
          return;
        }

        onUpdated(payload);
        setFeedback({ type: 'success', text: 'پروفائل اور تعارف کی تبدیلیاں محفوظ ہو گئیں۔' });
      } else {
        const res = await fetch('/api/portfolio', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
          },
          body: JSON.stringify(form),
        });
        const data = (await res.json()) as {
          ok?: boolean;
          profile?: ProfileSettings;
          error?: string;
        };

        if (!res.ok || !data.ok || !data.profile) {
          setFeedback({ type: 'error', text: data.error || 'محفوظ کرنے میں ناکامی۔' });
          return;
        }

        onUpdated(data.profile);
        setFeedback({ type: 'success', text: 'پروفائل اور تعارف کی تبدیلیاں کامیابی سے محفوظ ہو گئیں۔' });
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-8 text-right">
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

      {/* Portrait & About Photos */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Main Hero Portrait */}
        <div className="bg-[#FBF9F5] rounded-2xl border border-[#0F1E2E]/12 p-5">
          <p className="text-sm font-bold text-[#0F1E2E] leading-[2] mb-1">
            مرکزی پورٹریٹ تصویر{' '}
            <span className="font-latin text-xs font-normal text-[#5C6773]">
              (Hero Portrait)
            </span>
          </p>
          <p className="text-xs text-[#5C6773] leading-[2] mb-4">
            JPG, PNG یا WEBP (زیادہ سے زیادہ 5MB)
          </p>

          <div className="flex items-center gap-5">
            <div className="relative w-24 h-32 rounded-t-[3rem] rounded-b-lg overflow-hidden border border-[#9A7B3E]/60 bg-[#0F1E2E] shrink-0">
              <SafeImage
                src={form.profile_image_url}
                alt="پروفائل پیش منظر"
                sizes="96px"
                className="object-cover object-top"
              />
            </div>

            <div className="flex-1 space-y-2.5">
              <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#0F1E2E]/20 hover:border-[#9A7B3E] text-sm font-medium text-[#0F1E2E] cursor-pointer transition-colors leading-[2]">
                <Upload className="w-4 h-4 text-[#7D612C]" aria-hidden="true" />
                <span>
                  {uploadingSlot === 'profile' ? 'اپلوڈ ہو رہا ہے...' : 'نئی تصویر منتخب کریں'}
                </span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="sr-only"
                  disabled={uploadingSlot !== null}
                  onChange={(e) => handleImageUpload(e.target.files?.[0], 'profile')}
                />
              </label>

              <input
                type="text"
                dir="ltr"
                aria-label="Hero Portrait URL"
                value={form.profile_image_url}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, profile_image_url: e.target.value }))
                }
                className="font-latin w-full px-3 py-2 rounded-lg border border-[#0F1E2E]/15 bg-white text-xs text-left"
              />
            </div>
          </div>
        </div>

        {/* About Section Photo */}
        <div className="bg-[#FBF9F5] rounded-2xl border border-[#0F1E2E]/12 p-5">
          <p className="text-sm font-bold text-[#0F1E2E] leading-[2] mb-1">
            تعارف سیکشن تصویر{' '}
            <span className="font-latin text-xs font-normal text-[#5C6773]">
              (About Photo)
            </span>
          </p>
          <p className="text-xs text-[#5C6773] leading-[2] mb-4">
            تعارف سیکشن میں نمایاں ہونے والی تصویر
          </p>

          <div className="flex items-center gap-5">
            <div className="relative w-32 h-24 rounded-xl overflow-hidden border border-[#0F1E2E]/20 bg-[#0F1E2E] shrink-0">
              <SafeImage
                src={form.about_image_url}
                alt="تعارف پیش منظر"
                sizes="128px"
                className="object-cover"
              />
            </div>

            <div className="flex-1 space-y-2.5">
              <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#0F1E2E]/20 hover:border-[#9A7B3E] text-sm font-medium text-[#0F1E2E] cursor-pointer transition-colors leading-[2]">
                <Upload className="w-4 h-4 text-[#7D612C]" aria-hidden="true" />
                <span>
                  {uploadingSlot === 'about' ? 'اپلوڈ ہو رہا ہے...' : 'تصویر تبدیل کریں'}
                </span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="sr-only"
                  disabled={uploadingSlot !== null}
                  onChange={(e) => handleImageUpload(e.target.files?.[0], 'about')}
                />
              </label>

              <input
                type="text"
                dir="ltr"
                aria-label="About Image URL"
                value={form.about_image_url}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, about_image_url: e.target.value }))
                }
                className="font-latin w-full px-3 py-2 rounded-lg border border-[#0F1E2E]/15 bg-white text-xs text-left"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Text Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="profile-full-name"
            className="block text-sm font-semibold text-[#1A2530] mb-1.5 leading-[2]"
          >
            مکمل نام <span className="font-latin text-xs text-[#647280]">(Full Name)</span>
          </label>
          <input
            id="profile-full-name"
            type="text"
            required
            value={form.full_name}
            onChange={(e) => setForm((prev) => ({ ...prev, full_name: e.target.value }))}
            className="w-full px-4 py-2.5 rounded-xl border border-[#0F1E2E]/20 bg-[#FBF9F5] focus:bg-white focus:border-[#0F1E2E] focus:outline-none text-base leading-[2]"
          />
        </div>

        <div>
          <label
            htmlFor="profile-subtitle"
            className="block text-sm font-semibold text-[#1A2530] mb-1.5 leading-[2]"
          >
            عہدہ / ذیلی عنوان{' '}
            <span className="font-latin text-xs text-[#647280]">(Subtitle)</span>
          </label>
          <input
            id="profile-subtitle"
            type="text"
            required
            value={form.subtitle}
            onChange={(e) => setForm((prev) => ({ ...prev, subtitle: e.target.value }))}
            className="w-full px-4 py-2.5 rounded-xl border border-[#0F1E2E]/20 bg-[#FBF9F5] focus:bg-white focus:border-[#0F1E2E] focus:outline-none text-base leading-[2]"
          />
        </div>

        <div>
          <label
            htmlFor="profile-badge"
            className="block text-sm font-semibold text-[#1A2530] mb-1.5 leading-[2]"
          >
            مشن سطر <span className="font-latin text-xs text-[#647280]">(Hero Kicker)</span>
          </label>
          <input
            id="profile-badge"
            type="text"
            value={form.badge_text}
            onChange={(e) => setForm((prev) => ({ ...prev, badge_text: e.target.value }))}
            className="w-full px-4 py-2.5 rounded-xl border border-[#0F1E2E]/20 bg-[#FBF9F5] focus:bg-white focus:border-[#0F1E2E] focus:outline-none text-base leading-[2]"
          />
        </div>

        <div>
          <label
            htmlFor="profile-bio-heading"
            className="block text-sm font-semibold text-[#1A2530] mb-1.5 leading-[2]"
          >
            تعارف کی سرخی{' '}
            <span className="font-latin text-xs text-[#647280]">(Bio Heading)</span>
          </label>
          <input
            id="profile-bio-heading"
            type="text"
            value={form.bio_heading}
            onChange={(e) => setForm((prev) => ({ ...prev, bio_heading: e.target.value }))}
            className="w-full px-4 py-2.5 rounded-xl border border-[#0F1E2E]/20 bg-[#FBF9F5] focus:bg-white focus:border-[#0F1E2E] focus:outline-none text-base leading-[2]"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="profile-tagline"
          className="block text-sm font-semibold text-[#1A2530] mb-1.5 leading-[2]"
        >
          ہیرو پیغام <span className="font-latin text-xs text-[#647280]">(Hero Tagline)</span>
        </label>
        <textarea
          id="profile-tagline"
          rows={2}
          value={form.tagline}
          onChange={(e) => setForm((prev) => ({ ...prev, tagline: e.target.value }))}
          className="w-full px-4 py-2.5 rounded-xl border border-[#0F1E2E]/20 bg-[#FBF9F5] focus:bg-white focus:border-[#0F1E2E] focus:outline-none text-base leading-[2.2]"
        />
      </div>

      <div>
        <label
          htmlFor="profile-bio-body"
          className="block text-sm font-semibold text-[#1A2530] mb-1.5 leading-[2]"
        >
          تفصیلی تعارف <span className="font-latin text-xs text-[#647280]">(Biography Text)</span>
        </label>
        <textarea
          id="profile-bio-body"
          rows={4}
          required
          value={form.bio_body}
          onChange={(e) => setForm((prev) => ({ ...prev, bio_body: e.target.value }))}
          className="w-full px-4 py-2.5 rounded-xl border border-[#0F1E2E]/20 bg-[#FBF9F5] focus:bg-white focus:border-[#0F1E2E] focus:outline-none text-base leading-[2.3]"
        />
      </div>

      <div>
        <label
          htmlFor="profile-bio-highlight"
          className="block text-sm font-semibold text-[#1A2530] mb-1.5 leading-[2]"
        >
          نمایاں اقتباس{' '}
          <span className="font-latin text-xs text-[#647280]">(Mission Highlight)</span>
        </label>
        <textarea
          id="profile-bio-highlight"
          rows={2}
          value={form.bio_highlight}
          onChange={(e) => setForm((prev) => ({ ...prev, bio_highlight: e.target.value }))}
          className="w-full px-4 py-2.5 rounded-xl border border-[#0F1E2E]/20 bg-[#FBF9F5] focus:bg-white focus:border-[#0F1E2E] focus:outline-none text-base leading-[2.2]"
        />
      </div>

      <div className="flex justify-end pt-2">
        <button
          type="submit"
          disabled={saving || uploadingSlot !== null}
          className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-[#0F1E2E] hover:bg-[#172B40] disabled:opacity-60 text-white font-semibold text-base transition-colors leading-[2]"
        >
          <Save className="w-4 h-4 text-[#9A7B3E]" aria-hidden="true" />
          <span>{saving ? 'محفوظ ہو رہا ہے...' : 'پروفائل محفوظ کریں (Save Profile)'}</span>
        </button>
      </div>
    </form>
  );
}
