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
  const supabaseAvailable = isSupabaseConfigured();
  const [authChecked, setAuthChecked] = useState(false);
  const [needsSetup, setNeedsSetup] = useState(false);
  const [usernameRequired, setUsernameRequired] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [authMode, setAuthMode] = useState<'local' | 'supabase'>('local');
  const [authToken, setAuthToken] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<AdminTab>('profile');
  const [profile, setProfile] = useState<ProfileSettings>(initialData.profile);
  const [projects, setProjects] = useState<WelfareProject[]>(initialData.projects);
  const [media, setMedia] = useState<MediaGalleryItem[]>(initialData.media);

  useEffect(() => {
    let active = true;

    async function checkAuth() {
      if (supabaseAvailable) {
        const supabase = getSupabaseClient();
        if (supabase) {
          const { data } = await supabase.auth.getUser();
          if (active && data.user) {
            setAuthMode('supabase');
            setAuthenticated(true);
            setAuthChecked(true);
            return;
          }
        }
      }

      try {
        const res = await fetch('/api/admin/auth', { cache: 'no-store' });
        const status = (await res.json()) as {
          needsSetup?: boolean;
          usernameRequired?: boolean;
        };
        if (active) {
          setNeedsSetup(Boolean(status.needsSetup));
          setUsernameRequired(status.usernameRequired !== false);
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
  }, [supabaseAvailable]);

  const handleSignOut = async () => {
    if (authMode === 'supabase') {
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
      <div className="min-h-screen bg-[#FBF9F5] flex items-center justify-center p-6">
        <p className="text-base text-[#0F1E2E] leading-[2.2]">
          ایڈمن پینل لوڈ ہو رہا ہے...
        </p>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <AdminAuthGate
        supabaseAvailable={supabaseAvailable}
        needsSetup={needsSetup}
        usernameRequired={usernameRequired}
        onAuthenticated={({ mode, token }) => {
          setAuthMode(mode);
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
    <div className="min-h-screen bg-[#FAF7F1] flex flex-col">
      {/* Executive Admin Top Bar */}
      <header className="sticky top-0 z-30 bg-gradient-to-l from-[#122C4D] via-[#1B406D] to-[#0F243F] text-[#FAF7F1] border-b-2 border-[#C8A252]/70 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-3 sm:gap-6">
          <div className="flex items-center gap-2.5 sm:gap-4 min-w-0">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-semibold text-[#F6DA8D] hover:text-white transition-colors whitespace-nowrap shrink-0 leading-[2]"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
              <span>ویب سائٹ دیکھیں</span>
            </Link>
            <span aria-hidden="true" className="text-[#F6DA8D]/35 hidden sm:inline">
              |
            </span>
            <h1 className="hidden sm:block text-base sm:text-lg font-bold text-white truncate leading-[2]">
              ایڈمن ڈیش بورڈ — {profile.full_name}
            </h1>
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-[#F6DA8D]/40 bg-[#0F243F]/70 text-xs sm:text-sm font-medium text-[#FAF7F1] hover:bg-[#1B406D] transition-colors whitespace-nowrap shrink-0 leading-[2]"
          >
            <LogOut className="w-4 h-4 text-[#F6DA8D]" aria-hidden="true" />
            <span>لاگ آؤٹ</span>
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {/* Section Tabs */}
        <div
          role="tablist"
          aria-label="ایڈمن پینل سیکشنز"
          className="flex flex-wrap items-center gap-2 p-1.5 bg-[#F1EBE0] border border-[#0B1626]/12 rounded-xl mb-8"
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
                className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 leading-[2] ${
                  isActive
                    ? 'bg-[#0B1626] text-white shadow-sm'
                    : 'text-[#2C3B36] hover:text-[#0B1626]'
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${isActive ? 'text-[#D4BA7A]' : 'text-[#556660]'}`}
                  aria-hidden="true"
                />
                <span>{tab.labelUr}</span>
                <span
                  className={`font-latin text-xs font-normal ${
                    isActive ? 'text-[#D4BA7A]' : 'text-[#647280]'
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
            <div className="bg-white rounded-2xl border border-[#0F1E2E]/12 shadow-sm p-6 sm:p-8">
              <ProfileEditor
                profile={profile}
                mode={authMode}
                authToken={authToken}
                onUpdated={setProfile}
              />
            </div>
          )}

          {activeTab === 'projects' && (
            <ProjectsManager
              projects={projects}
              mode={authMode}
              authToken={authToken}
              onChange={setProjects}
            />
          )}

          {activeTab === 'media' && (
            <MediaManager
              items={media}
              mode={authMode}
              authToken={authToken}
              onChange={setMedia}
            />
          )}
        </div>
      </main>
    </div>
  );
}
