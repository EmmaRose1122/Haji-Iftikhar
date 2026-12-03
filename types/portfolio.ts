export type ProjectCategory =
  | 'religious'
  | 'education'
  | 'water'
  | 'welfare'
  | 'institutions';

export type ProjectFilterTab = 'all' | ProjectCategory;

export type MediaType = 'photo' | 'video';

export interface ProfileSettings {
  id: string;
  full_name: string;
  subtitle: string;
  badge_text: string;
  tagline: string;
  bio_heading: string;
  bio_body: string;
  bio_highlight: string;
  profile_image_url: string;
  about_image_url: string;
  updated_at?: string;
}

export interface ImpactStat {
  id: string;
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export type BusinessIconKey =
  | 'import'
  | 'customs'
  | 'shipping'
  | 'education'
  | 'hajj'
  | 'realestate';

export interface BusinessVenture {
  id: string;
  index: string;
  title: string;
  sector: string;
  description: string;
  scope: string;
  iconKey: BusinessIconKey;
}

export interface WelfareProject {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory;
  metric?: string;
  location?: string;
  featured?: boolean;
  sort_order: number;
  created_at?: string;
}

export interface WaterMajorProject {
  id: string;
  code: string;
  village: string;
  facility: string;
  summary: string;
}

export interface WaterVillage {
  id: number;
  name: string;
  scope: string;
}

export interface MediaGalleryItem {
  id: string;
  title: string;
  caption: string;
  media_type: MediaType;
  media_url: string;
  thumbnail_url?: string;
  category: ProjectCategory;
  created_at?: string;
}

export interface PortfolioBundle {
  profile: ProfileSettings;
  stats: ImpactStat[];
  businessVentures: BusinessVenture[];
  projects: WelfareProject[];
  waterMajorProjects: WaterMajorProject[];
  waterVillages: WaterVillage[];
  media: MediaGalleryItem[];
  source: 'supabase' | 'local';
}
