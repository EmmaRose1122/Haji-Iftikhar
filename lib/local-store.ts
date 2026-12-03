import {
  INITIAL_BUSINESS_VENTURES,
  INITIAL_IMPACT_STATS,
  INITIAL_MEDIA_GALLERY,
  INITIAL_PROFILE,
  INITIAL_PROJECTS,
  WATER_MAJOR_PROJECTS,
  WATER_VILLAGES,
} from '@/data/initialData';
import type {
  MediaGalleryItem,
  PortfolioBundle,
  ProfileSettings,
  WelfareProject,
} from '@/types/portfolio';

interface LocalPortfolioState {
  profile: ProfileSettings;
  projects: WelfareProject[];
  media: MediaGalleryItem[];
}

declare global {
  var __hajiPortfolioLocalStore: LocalPortfolioState | undefined;
}

function getStore(): LocalPortfolioState {
  if (!globalThis.__hajiPortfolioLocalStore) {
    globalThis.__hajiPortfolioLocalStore = {
      profile: { ...INITIAL_PROFILE },
      projects: INITIAL_PROJECTS.map((item) => ({ ...item })),
      media: INITIAL_MEDIA_GALLERY.map((item) => ({ ...item })),
    };
  }
  return globalThis.__hajiPortfolioLocalStore;
}

export function getLocalPortfolioBundle(): PortfolioBundle {
  const store = getStore();
  return {
    profile: { ...store.profile },
    stats: INITIAL_IMPACT_STATS,
    businessVentures: INITIAL_BUSINESS_VENTURES,
    projects: [...store.projects].sort((a, b) => a.sort_order - b.sort_order),
    waterMajorProjects: WATER_MAJOR_PROJECTS,
    waterVillages: WATER_VILLAGES,
    media: [...store.media],
    source: 'local',
  };
}

export function updateLocalProfile(patch: Partial<ProfileSettings>): ProfileSettings {
  const store = getStore();
  store.profile = {
    ...store.profile,
    ...Object.fromEntries(
      Object.entries(patch).filter(([, value]) => value !== undefined)
    ),
    updated_at: new Date().toISOString(),
  };
  return { ...store.profile };
}

export function addLocalProject(
  input: Omit<WelfareProject, 'id' | 'sort_order' | 'created_at'>
): WelfareProject {
  const store = getStore();
  const maxOrder = store.projects.reduce((acc, item) => Math.max(acc, item.sort_order), 0);
  const created: WelfareProject = {
    ...input,
    id: `proj-custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    sort_order: maxOrder + 1,
    created_at: new Date().toISOString(),
  };
  store.projects.unshift(created);
  return { ...created };
}

export function updateLocalProject(
  id: string,
  patch: Partial<Omit<WelfareProject, 'id'>>
): WelfareProject | null {
  const store = getStore();
  const idx = store.projects.findIndex((item) => item.id === id);
  if (idx === -1) return null;

  store.projects[idx] = {
    ...store.projects[idx],
    ...patch,
  };
  return { ...store.projects[idx] };
}

export function deleteLocalProject(id: string): boolean {
  const store = getStore();
  const prevLen = store.projects.length;
  store.projects = store.projects.filter((item) => item.id !== id);
  return store.projects.length < prevLen;
}

export function addLocalMedia(
  input: Omit<MediaGalleryItem, 'id' | 'created_at'>
): MediaGalleryItem {
  const store = getStore();
  const created: MediaGalleryItem = {
    ...input,
    id: `media-custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    created_at: new Date().toISOString(),
  };
  store.media.unshift(created);
  return { ...created };
}

export function updateLocalMedia(
  id: string,
  patch: Partial<Omit<MediaGalleryItem, 'id'>>
): MediaGalleryItem | null {
  const store = getStore();
  const idx = store.media.findIndex((item) => item.id === id);
  if (idx === -1) return null;

  store.media[idx] = {
    ...store.media[idx],
    ...patch,
  };
  return { ...store.media[idx] };
}

export function deleteLocalMedia(id: string): boolean {
  const store = getStore();
  const prevLen = store.media.length;
  store.media = store.media.filter((item) => item.id !== id);
  return store.media.length < prevLen;
}
