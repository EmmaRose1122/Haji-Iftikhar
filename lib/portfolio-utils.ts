import type {
  MediaGalleryItem,
  MediaType,
  ProfileSettings,
  ProjectCategory,
  ProjectFilterTab,
  WelfareProject,
} from '@/types/portfolio';

export const ALLOWED_CATEGORIES: readonly ProjectCategory[] = [
  'religious',
  'education',
  'water',
  'welfare',
  'institutions',
] as const;

export function isValidCategory(value: unknown): value is ProjectCategory {
  return (
    typeof value === 'string' &&
    (ALLOWED_CATEGORIES as readonly string[]).includes(value)
  );
}

export function filterProjectsByCategory(
  projects: WelfareProject[],
  activeTab: ProjectFilterTab
): WelfareProject[] {
  if (activeTab === 'all') {
    return projects;
  }
  return projects.filter((project) => project.category === activeTab);
}

export function getCategoryCounts(
  projects: WelfareProject[]
): Record<ProjectFilterTab, number> {
  const counts: Record<ProjectFilterTab, number> = {
    all: projects.length,
    religious: 0,
    education: 0,
    water: 0,
    welfare: 0,
    institutions: 0,
  };

  for (const project of projects) {
    if (isValidCategory(project.category)) {
      counts[project.category] += 1;
    }
  }
  return counts;
}

export function filterMediaByType(
  items: MediaGalleryItem[],
  filter: 'all' | MediaType
): MediaGalleryItem[] {
  if (filter === 'all') {
    return items;
  }
  return items.filter((item) => item.media_type === filter);
}

/**
 * Validates and sanitizes dynamic URLs to prevent XSS (javascript:, data:, etc.).
 * Allows safe relative public asset paths (/images/, /uploads/) and http/https URLs.
 */
export function sanitizeMediaUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  if (trimmed.startsWith('/')) {
    // Disallow protocol-relative URLs (//evil.com) or path traversal
    if (trimmed.startsWith('//') || trimmed.includes('..')) {
      return null;
    }
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export interface ParsedVideoEmbed {
  kind: 'youtube' | 'mp4' | 'invalid';
  embedUrl: string | null;
  youtubeId?: string;
}

const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;

/**
 * Safely parses YouTube watch/short/embed links or direct MP4/WebM video links.
 */
export function parseVideoEmbed(rawUrl: string): ParsedVideoEmbed {
  const safeUrl = sanitizeMediaUrl(rawUrl);
  if (!safeUrl) {
    return { kind: 'invalid', embedUrl: null };
  }

  // Direct local or remote video files
  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(safeUrl)) {
    return { kind: 'mp4', embedUrl: safeUrl };
  }

  if (safeUrl.startsWith('/')) {
    return { kind: 'invalid', embedUrl: null };
  }

  try {
    const parsed = new URL(safeUrl);
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();
    let videoId: string | null = null;

    if (host === 'youtu.be') {
      videoId = parsed.pathname.split('/').filter(Boolean)[0] ?? null;
    } else if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      if (parsed.pathname === '/watch') {
        videoId = parsed.searchParams.get('v');
      } else if (parsed.pathname.startsWith('/embed/')) {
        videoId = parsed.pathname.split('/')[2] ?? null;
      } else if (parsed.pathname.startsWith('/shorts/')) {
        videoId = parsed.pathname.split('/')[2] ?? null;
      }
    }

    if (videoId && YOUTUBE_ID_REGEX.test(videoId)) {
      return {
        kind: 'youtube',
        embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`,
        youtubeId: videoId,
      };
    }
  } catch {
    return { kind: 'invalid', embedUrl: null };
  }

  return { kind: 'invalid', embedUrl: null };
}

export interface ValidationResult<T> {
  ok: boolean;
  data?: T;
  error?: string;
}

export function validateProjectInput(input: {
  title?: unknown;
  description?: unknown;
  category?: unknown;
  metric?: unknown;
  location?: unknown;
  featured?: unknown;
}): ValidationResult<{
  title: string;
  description: string;
  category: ProjectCategory;
  metric: string;
  location: string;
  featured: boolean;
}> {
  const title = typeof input.title === 'string' ? input.title.trim() : '';
  const description = typeof input.description === 'string' ? input.description.trim() : '';
  const metric = typeof input.metric === 'string' ? input.metric.trim() : '';
  const location = typeof input.location === 'string' ? input.location.trim() : '';
  const featured = Boolean(input.featured);

  if (!title || title.length < 3) {
    return { ok: false, error: 'براہ کرم منصوبے کا عنوان درج کریں (کم از کم 3 حروف)۔' };
  }
  if (!description || description.length < 5) {
    return { ok: false, error: 'براہ کرم منصوبے کی تفصیل درج کریں۔' };
  }
  if (!isValidCategory(input.category)) {
    return { ok: false, error: 'درست کیٹیگری کا انتخاب کریں۔' };
  }

  return {
    ok: true,
    data: {
      title: title.slice(0, 200),
      description: description.slice(0, 1200),
      category: input.category,
      metric: metric.slice(0, 80),
      location: location.slice(0, 120),
      featured,
    },
  };
}

export function validateMediaInput(input: {
  title?: unknown;
  caption?: unknown;
  media_type?: unknown;
  media_url?: unknown;
  thumbnail_url?: unknown;
  category?: unknown;
}): ValidationResult<{
  title: string;
  caption: string;
  media_type: MediaType;
  media_url: string;
  thumbnail_url: string;
  category: ProjectCategory;
}> {
  const title = typeof input.title === 'string' ? input.title.trim() : '';
  const caption = typeof input.caption === 'string' ? input.caption.trim() : '';
  const mediaType = input.media_type === 'video' ? 'video' : input.media_type === 'photo' ? 'photo' : null;
  const rawUrl = typeof input.media_url === 'string' ? input.media_url.trim() : '';
  const rawThumb = typeof input.thumbnail_url === 'string' ? input.thumbnail_url.trim() : '';
  const category = isValidCategory(input.category) ? input.category : 'welfare';

  if (!title || title.length < 2) {
    return { ok: false, error: 'براہ کرم تصویر یا ویڈیو کا عنوان درج کریں۔' };
  }
  if (!mediaType) {
    return { ok: false, error: 'میڈیا کی قسم (تصویر یا ویڈیو) منتخب کریں۔' };
  }

  const safeUrl = sanitizeMediaUrl(rawUrl);
  if (!safeUrl) {
    return { ok: false, error: 'درست اور محفوظ میڈیا لنک یا اپلوڈ شدہ تصویر فراہم کریں۔' };
  }

  if (mediaType === 'video') {
    const parsedVideo = parseVideoEmbed(safeUrl);
    if (parsedVideo.kind === 'invalid') {
      return {
        ok: false,
        error: 'ویڈیو کے لیے درست YouTube لنک یا براہِ راست MP4 لنک درج کریں۔',
      };
    }
  }

  const safeThumb = rawThumb ? sanitizeMediaUrl(rawThumb) : null;
  const derivedYoutubeThumb =
    mediaType === 'video'
      ? (() => {
          const parsed = parseVideoEmbed(safeUrl);
          return parsed.youtubeId
            ? `https://img.youtube.com/vi/${parsed.youtubeId}/hqdefault.jpg`
            : '/images/solar-tubewell.jpg';
        })()
      : safeUrl;

  return {
    ok: true,
    data: {
      title: title.slice(0, 180),
      caption: caption.slice(0, 500),
      media_type: mediaType,
      media_url: safeUrl,
      thumbnail_url: safeThumb ?? derivedYoutubeThumb,
      category,
    },
  };
}

export function validateProfileInput(
  input: Partial<ProfileSettings>
): ValidationResult<Partial<ProfileSettings>> {
  const fullName = typeof input.full_name === 'string' ? input.full_name.trim() : '';
  const subtitle = typeof input.subtitle === 'string' ? input.subtitle.trim() : '';
  const bioBody = typeof input.bio_body === 'string' ? input.bio_body.trim() : '';

  if (!fullName || fullName.length < 3) {
    return { ok: false, error: 'مکمل نام درج کرنا ضروری ہے۔' };
  }
  if (!subtitle || subtitle.length < 3) {
    return { ok: false, error: 'عہدہ یا تعارفی سطر درج کرنا ضروری ہے۔' };
  }
  if (!bioBody || bioBody.length < 10) {
    return { ok: false, error: 'تعارفی متن (Bio) درج کرنا ضروری ہے۔' };
  }

  const profileImageUrl = input.profile_image_url
    ? sanitizeMediaUrl(input.profile_image_url)
    : undefined;
  if (input.profile_image_url && !profileImageUrl) {
    return { ok: false, error: 'پروفائل تصویر کا لنک درست نہیں ہے۔' };
  }

  const aboutImageUrl = input.about_image_url
    ? sanitizeMediaUrl(input.about_image_url)
    : undefined;
  if (input.about_image_url && !aboutImageUrl) {
    return { ok: false, error: 'تعارف سیکشن کی تصویر کا لنک درست نہیں ہے۔' };
  }

  return {
    ok: true,
    data: {
      full_name: fullName.slice(0, 120),
      subtitle: subtitle.slice(0, 160),
      badge_text:
        typeof input.badge_text === 'string' && input.badge_text.trim()
          ? input.badge_text.trim().slice(0, 120)
          : undefined,
      tagline:
        typeof input.tagline === 'string' && input.tagline.trim()
          ? input.tagline.trim().slice(0, 500)
          : undefined,
      bio_heading:
        typeof input.bio_heading === 'string' && input.bio_heading.trim()
          ? input.bio_heading.trim().slice(0, 200)
          : undefined,
      bio_body: bioBody.slice(0, 2500),
      bio_highlight:
        typeof input.bio_highlight === 'string' && input.bio_highlight.trim()
          ? input.bio_highlight.trim().slice(0, 600)
          : undefined,
      profile_image_url: profileImageUrl ?? undefined,
      about_image_url: aboutImageUrl ?? undefined,
    },
  };
}
