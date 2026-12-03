import {
  INITIAL_BUSINESS_VENTURES,
  INITIAL_IMPACT_STATS,
  WATER_MAJOR_PROJECTS,
  WATER_VILLAGES,
} from '@/data/initialData';
import { getLocalPortfolioBundle } from '@/lib/local-store';
import { isSupabaseConfigured } from '@/lib/supabase';
import { createServerSupabaseClient } from '@/utils/supabase/server';
import type {
  MediaGalleryItem,
  PortfolioBundle,
  ProfileSettings,
  WelfareProject,
} from '@/types/portfolio';

/**
 * Fetches live portfolio data from Supabase via SSR client when configured;
 * otherwise seamlessly falls back to the seeded local store.
 */
export async function getPortfolioData(): Promise<PortfolioBundle> {
  if (!isSupabaseConfigured()) {
    return getLocalPortfolioBundle();
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return getLocalPortfolioBundle();
  }

  const localFallback = getLocalPortfolioBundle();

  try {
    const [profileRes, projectsRes, mediaRes] = await Promise.all([
      supabase.from('profile_settings').select('*').eq('id', 'default-profile').maybeSingle(),
      supabase
        .from('projects')
        .select('*')
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: false }),
      supabase
        .from('media_gallery')
        .select('*')
        .order('created_at', { ascending: false }),
    ]);

    const profile: ProfileSettings =
      profileRes.data && !profileRes.error
        ? (profileRes.data as ProfileSettings)
        : localFallback.profile;

    const projects: WelfareProject[] =
      projectsRes.data && !projectsRes.error && projectsRes.data.length > 0
        ? (projectsRes.data as WelfareProject[])
        : localFallback.projects;

    const media: MediaGalleryItem[] =
      mediaRes.data && !mediaRes.error && mediaRes.data.length > 0
        ? (mediaRes.data as MediaGalleryItem[])
        : localFallback.media;

    return {
      profile,
      stats: INITIAL_IMPACT_STATS,
      businessVentures: INITIAL_BUSINESS_VENTURES,
      projects,
      waterMajorProjects: WATER_MAJOR_PROJECTS,
      waterVillages: WATER_VILLAGES,
      media,
      source: 'supabase',
    };
  } catch (error) {
    console.error('Supabase fetch failed; falling back to local portfolio store:', error);
    return localFallback;
  }
}
