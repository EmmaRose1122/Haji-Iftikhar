import {
  INITIAL_IMPACT_STATS,
  INITIAL_MEDIA_GALLERY,
  INITIAL_PROFILE,
  INITIAL_PROJECTS,
  WATER_MAJOR_PROJECTS,
  WATER_VILLAGES,
} from '@/data/initialData';
import { getLocalPortfolioBundle } from '@/lib/local-store';
import { getSupabaseClient, isSupabaseConfigured } from '@/lib/supabase';
import type {
  MediaGalleryItem,
  PortfolioBundle,
  ProfileSettings,
  WelfareProject,
} from '@/types/portfolio';

/**
 * Fetches live portfolio data from Supabase when configured;
 * otherwise seamlessly falls back to the seeded local store.
 */
export async function getPortfolioData(): Promise<PortfolioBundle> {
  if (!isSupabaseConfigured()) {
    return getLocalPortfolioBundle();
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return getLocalPortfolioBundle();
  }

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
        : INITIAL_PROFILE;

    const projects: WelfareProject[] =
      projectsRes.data && !projectsRes.error && projectsRes.data.length > 0
        ? (projectsRes.data as WelfareProject[])
        : INITIAL_PROJECTS;

    const media: MediaGalleryItem[] =
      mediaRes.data && !mediaRes.error && mediaRes.data.length > 0
        ? (mediaRes.data as MediaGalleryItem[])
        : INITIAL_MEDIA_GALLERY;

    return {
      profile,
      stats: INITIAL_IMPACT_STATS,
      projects,
      waterMajorProjects: WATER_MAJOR_PROJECTS,
      waterVillages: WATER_VILLAGES,
      media,
      source: 'supabase',
    };
  } catch (error) {
    console.error('Supabase fetch failed; falling back to initial seed data:', error);
    return getLocalPortfolioBundle();
  }
}
