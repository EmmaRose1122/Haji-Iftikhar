'use client';

import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  PROJECT_CATEGORY_META,
  PROJECT_FILTER_TABS,
} from '@/data/initialData';
import {
  filterProjectsByCategory,
  getCategoryCounts,
} from '@/lib/portfolio-utils';
import type { ProjectFilterTab, WelfareProject } from '@/types/portfolio';

interface ProjectsSectionProps {
  projects: WelfareProject[];
}

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [activeTab, setActiveTab] = useState<ProjectFilterTab>('all');

  const counts = useMemo(() => getCategoryCounts(projects), [projects]);
  const filteredProjects = useMemo(
    () => filterProjectsByCategory(projects, activeTab),
    [projects, activeTab]
  );

  return (
    <section
      id="projects"
      className="scroll-mt-20 py-16 sm:py-24 bg-[#FBF9F5] border-b border-[#E6E0D6]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="text-right max-w-2xl">
            <div className="inline-flex items-center gap-3 mb-3">
              <span aria-hidden="true" className="w-7 h-[1.5px] bg-[#9A7B3E]" />
              <span className="text-sm font-semibold text-[#7D612C] leading-[2]">
                فلاحی، تعلیمی اور دینی خدمات
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F1E2E] leading-[2] text-balance">
              علاقے کی تعمیر و فلاح کے نمایاں منصوبے
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#4A5866] leading-[2.2] max-w-md text-right">
            ذیل میں مختلف شعبہ جات کے مطابق خدمات کی تفصیل منتخب کریں۔ کل ریکارڈ شدہ منصوبے:{' '}
            <span className="font-latin tabular-nums font-bold text-[#0F1E2E]">
              {counts.all}
            </span>
          </p>
        </div>

        {/* Interactive Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="فلاحی منصوبوں کی کیٹیگریز"
          className="flex flex-wrap items-center gap-2 p-1.5 bg-[#F3EFE8] border border-[#E6E0D6] rounded-xl mb-10"
        >
          {PROJECT_FILTER_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-4 py-2 rounded-lg text-sm sm:text-[15px] font-medium transition-colors whitespace-nowrap shrink-0 leading-[2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F1E2E] ${
                  isActive
                    ? 'text-[#FBF9F5]'
                    : 'text-[#303E4C] hover:text-[#0F1E2E]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeProjectCategoryTab"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 bg-[#0F1E2E] rounded-lg shadow-sm"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-2">
                  <span>{tab.labelUr}</span>
                  <span
                    className={`font-latin tabular-nums text-xs ${
                      isActive ? 'text-[#D4BA7A]' : 'text-[#647280]'
                    }`}
                  >
                    ({counts[tab.id]})
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="bg-white border border-[#E6E0D6] rounded-2xl p-12 text-center">
            <p className="text-lg text-[#4A5866] leading-[2.2]">
              اس کیٹیگری میں فی الحال کوئی منصوبہ درج نہیں ہے۔
            </p>
          </div>
        ) : (
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            data-testid="projects-grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProjects.map((project) => {
              const catMeta = PROJECT_CATEGORY_META[project.category];
              return (
                <article
                  key={project.id}
                  className="group bg-white rounded-2xl border border-[#E6E0D6] hover:border-[#9A7B3E]/70 p-6 sm:p-7 flex flex-col justify-between transition-colors shadow-[0_6px_24px_-18px_rgba(15,30,46,0.16)]"
                >
                  <div className="text-right">
                    {/* Clean unboxed metadata kicker */}
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#7D612C] leading-[2] mb-2">
                      <span>{catMeta.labelUr}</span>
                      {project.location && (
                        <>
                          <span aria-hidden="true" className="text-[#CBD5E1]">
                            ·
                          </span>
                          <span className="text-[#5C6773] font-normal">
                            {project.location}
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="text-lg sm:text-[19px] font-bold text-[#0F1E2E] leading-[2.15] mb-3 group-hover:text-[#1F3A56] transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-[15px] text-[#3D4B59] leading-[2.3]">
                      {project.description}
                    </p>
                  </div>

                  {project.metric && (
                    <div className="mt-6 pt-4 border-t border-[#EFEAE0] flex items-center justify-between text-xs text-[#4A5866]">
                      <span className="leading-[2]">نمایاں اثر</span>
                      <span className="font-semibold text-[#0F1E2E] leading-[2]">
                        {project.metric}
                      </span>
                    </div>
                  )}
                </article>
              );
            })}
          </motion.div>
        )}
      </div>
    </section>
  );
}
