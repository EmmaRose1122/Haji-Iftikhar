'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  FolderKanban,
  Images,
  LogOut,
  UserRoundCog,
} from 'lucide-react';
import AdminAuthGate from '@/components/admin/AdminAuthGate';
import MediaManager from '@/components/admin/MediaManager';
import ProfileEditor from '@/components/admin/ProfileEditor';
import ProjectsManager from '@/components/admin/ProjectsManager';
import { getSupabaseClient, isSupabaseConfigured } from '@/lib/supabase';
import type {
  MediaGalleryItem,
  PortfolioBundle,
  ProfileSettings,
  WelfareProject,
} from '@/types/portfolio';

interface AdminDashboardClientProps {
  initialData: PortfolioBundle;
}

type AdminTab = 'profile' | 'projects' | 'media';

export default function AdminDashboardClient({
  initialData,
}: AdminDashboardClientProps) {
  const supabaseMode = isSupabaseConfigured();
  const [authChecked, setAuthChecked] = useState(false);
  const [needsSetup, setNeedsSetup] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [authToken, setAuthToken] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<AdminTab>('profile');
  const [profile, setProfile] = useState<ProfileSettings>(initialData.profile);
  const [projects, setProjects] = useState<WelfareProject[]>(initialData.projects);
  const [media, setMedia] = useState<MediaGalleryItem[]>(initialData.media);

  useEffect(() => {
    let active = true;

    async function checkAuth() {
      if (supabaseMode) {
        const supabase = getSupabaseClient();
        if (supabase) {
          const { data } = await supabase.auth.getSession();
          if (active) {
            setAuthenticated(Boolean(data.session));
            setAuthChecked(true);
          }
          return;
        }
      }

      try {
        const res = await fetch('/api/admin/auth', { cache: 'no-store' });
        const status = (await res.json()) as { needsSetup?: boolean };
        if (active) {
          setNeedsSetup(Boolean(status.needsSetup));
          setAuthenticated(false);
          setAuthChecked(true);
        }
      } catch {
        if (active) {
          setAuthChecked(true);
        }
      }
    }

    checkAuth();
    return () => {
      active = false;
    };
  }, [supabaseMode]);

  const handleSignOut = async () => {
    if (supabaseMode) {
      const supabase = getSupabaseClient();
      if (supabase) {
        await supabase.auth.signOut();
      }
    }
    setAuthToken(null);
    setAuthenticated(false);
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center p-6">
        <p className="text-base text-[#064E3B] leading-[2.2]">
          ایڈمن پینل لوڈ ہو رہا ہے...
        </p>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <AdminAuthGate
        mode={supabaseMode ? 'supabase' : 'local'}
        needsSetup={needsSetup}
        onAuthenticated={(token) => {
          setAuthToken(token);
          setNeedsSetup(false);
          setAuthenticated(true);
        }}
      />
    );
  }

  const tabs: Array<{
    id: AdminTab;
    labelUr: string;
    labelEn: string;
    icon: typeof UserRoundCog;
    count?: number;
  }> = [
    {
      id: 'profile',
      labelUr: 'پروفائل و تعارف',
      labelEn: 'Profile Settings',
      icon: UserRoundCog,
    },
    {
      id: 'projects',
      labelUr: 'فلاحی منصوبے',
      labelEn: 'Welfare Projects',
      icon: FolderKanban,
      count: projects.length,
    },
    {
      id: 'media',
      labelUr: 'میڈیا گیلری',
      labelEn: 'Media Gallery',
      icon: Images,
      count: media.length,
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F5] flex flex-col">
      {/* Executive Admin Top Bar */}
      <header className="sticky top-0 z-30 bg-[#042F25] text-[#FAF8F5] border-b border-[#D4AF37]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          <div className="flex items-center gap-4 min-w-0">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-[#E8D595] hover:text-white transition-colors whitespace-nowrap shrink-0 leading-[2]"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
              <span>ویب سائٹ دیکھیں</span>
            </Link>
            <span aria-hidden="true" className="text-[#D4AF37]/30">
              |
            </span>
            <h1 className="text-base sm:text-lg font-bold text-white truncate leading-[2]">
              ایڈمن ڈیش بورڈ — {profile.full_name}
            </h1>
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-[#D4AF37]/35 text-xs sm:text-sm text-[#FAF8F5] hover:bg-[#064E3B] transition-colors whitespace-nowrap shrink-0 leading-[2]"
          >
            <LogOut className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
            <span>لاگ آؤٹ</span>
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* Section Tabs */}
        <div
          role="tablist"
          aria-label="ایڈمن پینل سیکشنز"
          className="flex flex-wrap items-center gap-2 p-1.5 bg-[#F3EFE7] border border-[#064E3B]/12 rounded-xl mb-8"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 leading-[2] ${
                  isActive
                    ? 'bg-[#064E3B] text-white shadow-sm'
                    : 'text-[#2C3B36] hover:text-[#064E3B]'
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${isActive ? 'text-[#D4AF37]' : 'text-[#556660]'}`}
                  aria-hidden="true"
                />
                <span>{tab.labelUr}</span>
                <span
                  className={`font-latin text-xs font-normal ${
                    isActive ? 'text-[#E8D595]' : 'text-[#6A7B75]'
                  }`}
                >
                  ({tab.labelEn}
                  {typeof tab.count === 'number' ? ` · ${tab.count}` : ''})
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Panel Container */}
        <div>
          {activeTab === 'profile' && (
            <div className="bg-white rounded-2xl border border-[#064E3B]/12 shadow-sm p-6 sm:p-8">
              <ProfileEditor
                profile={profile}
                mode={supabaseMode ? 'supabase' : 'local'}
                authToken={authToken}
                onUpdated={setProfile}
              />
            </div>
          )}

          {activeTab === 'projects' && (
            <ProjectsManager
              projects={projects}
              mode={supabaseMode ? 'supabase' : 'local'}
              authToken={authToken}
              onChange={setProjects}
            />
          )}

          {activeTab === 'media' && (
            <MediaManager
              items={media}
              mode={supabaseMode ? 'supabase' : 'local'}
              authToken={authToken}
              onChange={setMedia}
            />
          )}
        </div>
      </main>
    </div>
  );
}
