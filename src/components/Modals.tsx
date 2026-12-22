import React, { useEffect, useState } from 'react';
import { Download, Printer, X } from 'lucide-react';
import {
  EDUCATION_TIMELINE,
  INTERNSHIP_EXPERIENCE,
  PORTFOLIO_PROFILE,
  TRAINING_AND_HACKATHONS,
  VISIBLE_SKILL_CATEGORIES,
  type SocialLinks,
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDownloadPdf: () => void;
  socialLinks: SocialLinks;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
  onDownloadPdf,
  socialLinks,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0E1B36] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Toolbar */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4 bg-slate-50 dark:bg-[#081226]">
          <h2
            id="resume-modal-title"
            className="text-base font-semibold text-slate-900 dark:text-white"
          >
            Resume Preview — {PORTFOLIO_PROFILE.name}
          </h2>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-sky-500 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>

            <button
              type="button"
              onClick={onDownloadPdf}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-sky-600 hover:bg-sky-500 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Document Sheet */}
        <div className="overflow-y-auto p-6 sm:p-10 bg-white text-slate-900 space-y-6">
          <div className="border-b border-slate-200 pb-5">
            <h3 className="text-2xl font-bold tracking-tight text-slate-900">
              {PORTFOLIO_PROFILE.name}
            </h3>
            <p className="text-sm font-medium text-sky-700 mt-1">
              {PORTFOLIO_PROFILE.degree} in {PORTFOLIO_PROFILE.department} ·{' '}
              {PORTFOLIO_PROFILE.year}
            </p>
            <p className="text-xs text-slate-600 mt-1">
              {PORTFOLIO_PROFILE.college}, {PORTFOLIO_PROFILE.location}
              {socialLinks.linkedin ? ` · LinkedIn: ${socialLinks.linkedin}` : ''}
              {socialLinks.github ? ` · GitHub: ${socialLinks.github}` : ''}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-wider uppercase text-sky-700 mb-2">
              Career Objective
            </h4>
            <p className="text-sm text-slate-700 leading-relaxed">
              {PORTFOLIO_PROFILE.resumeSummary}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-wider uppercase text-sky-700 mb-3">
              Education
            </h4>
            <div className="space-y-3">
              {EDUCATION_TIMELINE.map((edu) => (
                <div
                  key={edu.id}
                  className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-sm"
                >
                  <div>
                    <p className="font-semibold text-slate-900">
                      {edu.degree}
                      {edu.department ? ` — ${edu.department}` : ''}
                    </p>
                    <p className="text-slate-600 text-xs">
                      {edu.institution}, {edu.location} · {edu.details}
                    </p>
                  </div>
                  <div className="text-xs text-slate-600 font-mono tabular-nums sm:text-right shrink-0">
                    <span>{edu.period}</span> ·{' '}
                    <span className="font-semibold text-slate-900">
                      {edu.scoreLabel}: {edu.scoreValue}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-wider uppercase text-sky-700 mb-3">
              Internship &amp; Web Design Training
            </h4>
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-2">
              <p className="text-sm font-semibold text-slate-900">
                {INTERNSHIP_EXPERIENCE.role} — {INTERNSHIP_EXPERIENCE.organization}
              </p>
              <span className="text-xs text-slate-600">{INTERNSHIP_EXPERIENCE.duration}</span>
            </div>
            <p className="text-xs text-slate-700 mb-2">
              <span className="font-semibold">Technologies:</span>{' '}
              {INTERNSHIP_EXPERIENCE.technologies.join(', ')}
            </p>
            <ul className="list-disc pl-5 space-y-1 text-xs text-slate-700">
              {INTERNSHIP_EXPERIENCE.responsibilities.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-wider uppercase text-sky-700 mb-3">
              Technical &amp; Soft Skills
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-700">
              {VISIBLE_SKILL_CATEGORIES.map((cat) => (
                <p key={cat.id}>
                  <span className="font-semibold text-slate-900">{cat.title}:</span>{' '}
                  {cat.items.join(', ')}
                </p>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-wider uppercase text-sky-700 mb-2">
              Projects, Training &amp; Hackathons
            </h4>
            <ul className="list-disc pl-5 space-y-1 text-xs text-slate-700">
              <li>
                Completed Independent Projects: 0 (Currently building practical web pages in ongoing Web Design Training).
              </li>
              {TRAINING_AND_HACKATHONS.map((item) => (
                <li key={item.title}>
                  <span className="font-semibold text-slate-900">{item.title}</span> ({item.status})
                  {item.detail ? ` — ${item.detail}` : ''}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

interface SocialLinksModalProps {
  isOpen: boolean;
  onClose: () => void;
  socialLinks: SocialLinks;
  onSave: (links: SocialLinks) => void;
}

export const SocialLinksModal: React.FC<SocialLinksModalProps> = ({
  isOpen,
  onClose,
  socialLinks,
  onSave,
}) => {
  const [linkedin, setLinkedin] = useState(socialLinks.linkedin);
  const [github, setGithub] = useState(socialLinks.github);

  useEffect(() => {
    setLinkedin(socialLinks.linkedin);
    setGithub(socialLinks.github);
  }, [socialLinks, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ linkedin: linkedin.trim(), github: github.trim() });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="social-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0E1B36] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-slate-200 dark:border-slate-800">
          <h2
            id="social-modal-title"
            className="text-base font-semibold text-slate-900 dark:text-white"
          >
            Connect Your Social Profiles
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            Paste your real LinkedIn and GitHub profile URLs below so recruiters can visit your profiles directly. Saved locally in your browser.
          </p>

          <div>
            <label
              htmlFor="linkedin-url"
              className="block text-xs font-medium text-slate-700 dark:text-slate-200 mb-1.5"
            >
              LinkedIn Profile URL
            </label>
            <input
              id="linkedin-url"
              type="url"
              value={linkedin}
              onChange={(e) => setLinkedin(e.target.value)}
              placeholder="https://www.linkedin.com/in/your-handle"
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#081226] text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-500"
            />
          </div>

          <div>
            <label
              htmlFor="github-url"
              className="block text-xs font-medium text-slate-700 dark:text-slate-200 mb-1.5"
            >
              GitHub Profile URL
            </label>
            <input
              id="github-url"
              type="url"
              value={github}
              onChange={(e) => setGithub(e.target.value)}
              placeholder="https://github.com/your-username"
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#081226] text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-500"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-slate-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-sky-600 hover:bg-sky-500 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950"
            >
              Save Links
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
