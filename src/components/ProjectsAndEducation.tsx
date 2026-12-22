import React from 'react';
import {
  Award,
  Briefcase,
  CheckCircle2,
  FolderGit2,
  GraduationCap,
  Lightbulb,
} from 'lucide-react';
import {
  EDUCATION_TIMELINE,
  INTERNSHIP_EXPERIENCE,
  TRAINING_AND_HACKATHONS,
} from '../data/portfolioData';

export const ProjectsAndEducation: React.FC = () => {
  const trainingItems = TRAINING_AND_HACKATHONS.filter((i) => i.category === 'Training');
  const hackathonItems = TRAINING_AND_HACKATHONS.filter((i) => i.category === 'Hackathon');

  return (
    <>
      {/* 4. Featured Projects & Ongoing Practical Work */}
      <section
        id="projects"
        className="py-20 border-b border-slate-200/80 dark:border-slate-800/80"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-medium text-sky-600 dark:text-sky-400 mb-2">
                03. Projects &amp; Practical Work
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                Active Training &amp; Hackathon Exploration
              </h2>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300 font-mono tabular-nums">
              Completed Projects: 0 · In Progress
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Practical Training Card */}
            <article className="p-6 sm:p-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E1B36] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-sky-50 dark:bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                    <FolderGit2 className="w-5 h-5" />
                  </div>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Ongoing Training · {INTERNSHIP_EXPERIENCE.organization}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                  Practical Web Design Exercises
                </h3>

                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                  Learning website design, creating structured web pages, and practicing frontend development fundamentals through guided exercises during my internship training.
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                <span>HTML</span>
                <span aria-hidden="true">·</span>
                <span>CSS</span>
                <span aria-hidden="true">·</span>
                <span>JavaScript</span>
                <span aria-hidden="true">·</span>
                <span>Web Design Tools</span>
              </div>
            </article>

            {/* Hackathon Concept Card */}
            <article className="p-6 sm:p-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E1B36] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-sky-50 dark:bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                    <Lightbulb className="w-5 h-5" />
                  </div>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Hackathon Topic
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                  AI Sign Care
                </h3>

                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                  Selected hackathon topic focused on exploring accessible sign-care ideas and user-centered web design concepts as part of collaborative problem solving.
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                <span>Hackathon Exploration</span>
                <span aria-hidden="true">·</span>
                <span>Problem Solving</span>
                <span aria-hidden="true">·</span>
                <span>Teamwork</span>
              </div>
            </article>
          </div>

          <p className="mt-6 text-sm text-slate-600 dark:text-slate-400">
            Independent completed projects currently stand at 0. New web development builds will be published here as my training progresses.
          </p>
        </div>
      </section>

      {/* 5. Education Vertical Timeline */}
      <section
        id="education"
        className="py-20 border-b border-slate-200/80 dark:border-slate-800/80"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-sm font-medium text-sky-600 dark:text-sky-400 mb-2">
              04. Education
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Academic Timeline
            </h2>
          </div>

          <div className="relative pl-8 sm:pl-10 space-y-8 before:content-[''] before:absolute before:left-[11px] sm:before:left-[15px] before:top-2 before:bottom-2 before:w-px before:bg-slate-200 dark:before:bg-slate-800">
            {EDUCATION_TIMELINE.map((edu, idx) => (
              <div key={edu.id} className="relative">
                {/* Timeline Node */}
                <div
                  aria-hidden="true"
                  className={`absolute -left-8 sm:-left-10 top-1.5 w-6 h-6 sm:w-8 sm:h-8 rounded-full border flex items-center justify-center ${
                    idx === 0
                      ? 'bg-sky-600 dark:bg-sky-500 border-sky-600 dark:border-sky-400 text-white dark:text-slate-950'
                      : 'bg-white dark:bg-[#0E1B36] border-slate-300 dark:border-slate-700 text-sky-600 dark:text-sky-400'
                  }`}
                >
                  <GraduationCap className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>

                <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E1B36]">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-medium text-sky-600 dark:text-sky-400">
                      {edu.level} · {edu.period}
                    </span>
                    <span className="font-mono text-xs font-medium tabular-nums text-slate-700 dark:text-slate-200">
                      {edu.scoreLabel}: {edu.scoreValue}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white">
                    {edu.degree}
                    {edu.department ? ` — ${edu.department}` : ''}
                  </h3>

                  <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 mt-1">
                    {edu.institution}, {edu.location}
                  </p>

                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2">
                    {edu.details}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Internships & Experience */}
      <section
        id="experience"
        className="py-20 border-b border-slate-200/80 dark:border-slate-800/80"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-sm font-medium text-sky-600 dark:text-sky-400 mb-2">
              05. Internships &amp; Experience
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Current Internship Training
            </h2>
          </div>

          <div className="p-6 sm:p-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E1B36]">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-200/80 dark:border-slate-800/80">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-sky-50 dark:bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                    {INTERNSHIP_EXPERIENCE.role}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-0.5">
                    {INTERNSHIP_EXPERIENCE.organization}
                  </p>
                </div>
              </div>

              <div className="text-sm font-medium text-sky-600 dark:text-sky-400">
                {INTERNSHIP_EXPERIENCE.duration}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
                  Responsibilities
                </h4>
                <ul className="space-y-2.5">
                  {INTERNSHIP_EXPERIENCE.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 space-y-6">
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
                    Technologies Used
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    {INTERNSHIP_EXPERIENCE.technologies.join(' · ')}
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
                    Key Learning &amp; Outcomes
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {INTERNSHIP_EXPERIENCE.outcomes}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Certifications, Training & Hackathons */}
      <section
        id="certifications"
        className="py-20 border-b border-slate-200/80 dark:border-slate-800/80"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-medium text-sky-600 dark:text-sky-400 mb-2">
                06. Certifications &amp; Hackathons
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                Training Programs &amp; Participation
              </h2>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300 font-mono tabular-nums">
              Certifications Earned: 0
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E1B36]">
              <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <Award className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                <span>Training &amp; Skill Development</span>
              </h3>

              <div className="divide-y divide-slate-200/80 dark:divide-slate-800/80">
                {trainingItems.map((item) => (
                  <div
                    key={item.title}
                    className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-white">
                        {item.title}
                      </p>
                      {item.detail && (
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                          {item.detail}
                        </p>
                      )}
                    </div>
                    <span className="text-xs font-medium text-sky-600 dark:text-sky-400 whitespace-nowrap shrink-0">
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E1B36] flex flex-col justify-between">
              <div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                  <span>Hackathons</span>
                </h3>
                {hackathonItems.map((item) => (
                  <div key={item.title} className="space-y-2">
                    <p className="text-xs font-medium text-sky-600 dark:text-sky-400">
                      {item.status}
                    </p>
                    <p className="text-lg font-semibold text-slate-900 dark:text-white">
                      {item.title}
                    </p>
                    {item.detail && (
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {item.detail}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
