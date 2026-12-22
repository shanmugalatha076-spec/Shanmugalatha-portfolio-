import React, { useState } from 'react';
import {
  Code2,
  Cpu,
  Database,
  Layers,
  Layout,
  Sparkles,
  Users,
  Wrench,
} from 'lucide-react';
import {
  ABOUT_METRICS,
  PORTFOLIO_PROFILE,
  VISIBLE_SKILL_CATEGORIES,
  type SkillCategory,
  type SkillGroupType,
} from '../data/portfolioData';

type FilterTab = 'all' | SkillGroupType;

const CATEGORY_ICON_MAP: Record<SkillCategory['iconName'], React.ComponentType<{ className?: string }>> = {
  code: Code2,
  layout: Layout,
  layers: Layers,
  database: Database,
  wrench: Wrench,
  cpu: Cpu,
  sparkles: Sparkles,
  users: Users,
};

export const AboutAndSkills: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');

  const filteredCategories =
    activeFilter === 'all'
      ? VISIBLE_SKILL_CATEGORIES
      : VISIBLE_SKILL_CATEGORIES.filter((cat) => cat.group === activeFilter);

  const filterTabs: { id: FilterTab; label: string }[] = [
    { id: 'all', label: 'All Skills' },
    { id: 'technical', label: 'Technical' },
    { id: 'tools', label: 'Tools & AI' },
    { id: 'soft', label: 'Soft Skills' },
  ];

  return (
    <>
      {/* 2. About Me Section */}
      <section
        id="about"
        className="py-20 border-b border-slate-200/80 dark:border-slate-800/80"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-12">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-sky-600 dark:text-sky-400 mb-2">
                01. About Me
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                Building Strong Engineering Foundations
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-4">
              {PORTFOLIO_PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base text-slate-600 dark:text-slate-300 leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Three Key Honest Number Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ABOUT_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E1B36]"
              >
                <p className="font-mono text-3xl sm:text-4xl font-semibold tabular-nums text-sky-600 dark:text-sky-400 mb-2">
                  {metric.value}
                </p>
                <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-1">
                  {metric.label}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-snug">
                  {metric.context}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Technical Skills Section */}
      <section
        id="skills"
        className="py-20 border-b border-slate-200/80 dark:border-slate-800/80"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-sm font-medium text-sky-600 dark:text-sky-400 mb-2">
                02. Technical Skills
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                Languages, Tools &amp; Core Strengths
              </h2>
            </div>

            {/* Interactive Segmented Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter skill categories"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-[#0E1B36]"
            >
              {filterTabs.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-white dark:bg-sky-500 text-slate-900 dark:text-slate-950 shadow-sm'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCategories.map((category) => {
              const Icon = CATEGORY_ICON_MAP[category.iconName];
              return (
                <div
                  key={category.id}
                  className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E1B36] flex flex-col"
                >
                  <div className="flex items-center gap-3 pb-4 mb-4 border-b border-slate-200/80 dark:border-slate-800/80">
                    <div className="w-10 h-10 rounded-lg bg-sky-50 dark:bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                      {category.title}
                    </h3>
                  </div>

                  <ul className="divide-y divide-slate-100 dark:divide-slate-800/70 flex-1">
                    {category.items.map((skill) => (
                      <li
                        key={skill}
                        className="py-2 first:pt-0 last:pb-0 text-sm text-slate-700 dark:text-slate-200"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
