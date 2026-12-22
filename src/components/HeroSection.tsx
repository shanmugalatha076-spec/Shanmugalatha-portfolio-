import React, { useRef, useState } from 'react';
import {
  ArrowDownRight,
  Camera,
  Download,
  Github,
  Linkedin,
  Moon,
  RotateCcw,
  Sun,
  User,
} from 'lucide-react';
import { PORTFOLIO_PROFILE, type SocialLinks } from '../data/portfolioData';

interface HeroSectionProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onDownloadResume: () => void;
  customPhoto: string | null;
  onUploadPhoto: (dataUrl: string) => void;
  onResetPhoto: () => void;
  socialLinks: SocialLinks;
  onOpenSocialModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  isDark,
  onToggleTheme,
  onDownloadResume,
  customPhoto,
  onUploadPhoto,
  onResetPhoto,
  socialLinks,
  onOpenSocialModal,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imageError, setImageError] = useState(false);

  const activePhotoSrc = customPhoto || PORTFOLIO_PROFILE.defaultPortraitPath;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageError(false);
        onUploadPhoto(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleProjectsScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const renderSocialAction = (platform: 'linkedin' | 'github') => {
    const url = socialLinks[platform].trim();
    const label = platform === 'linkedin' ? 'LinkedIn' : 'GitHub';
    const Icon = platform === 'linkedin' ? Linkedin : Github;

    if (url) {
      return (
        <a
          key={platform}
          href={url.startsWith('http') ? url : `https://${url}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label} profile`}
          title={`${label} profile`}
          className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-sky-500 hover:text-sky-600 dark:hover:border-sky-400 dark:hover:text-sky-400 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
        >
          <Icon className="w-5 h-5" />
        </a>
      );
    }

    return (
      <button
        key={platform}
        type="button"
        onClick={onOpenSocialModal}
        aria-label={`Add your ${label} link`}
        title={`Add your ${label} profile URL`}
        className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-sky-500 hover:text-sky-600 dark:hover:border-sky-400 dark:hover:text-sky-400 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
      >
        <Icon className="w-5 h-5" />
      </button>
    );
  };

  return (
    <section
      id="home"
      className="pt-8 pb-20 sm:pt-12 sm:pb-24 border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Hero Utility Strip: Location metadata & Light/Dark mode switch */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-slate-200/70 dark:border-slate-800/70">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            <span>{PORTFOLIO_PROFILE.college}</span>
            <span aria-hidden="true">·</span>
            <span>{PORTFOLIO_PROFILE.location}</span>
            <span aria-hidden="true">·</span>
            <span>Open to Internships</span>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0E1B36] text-slate-700 dark:text-slate-200 hover:border-sky-500 dark:hover:border-sky-400 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
          >
            {isDark ? (
              <>
                <Sun className="w-4 h-4 text-sky-400" />
                <span>Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-sky-600" />
                <span>Dark Mode</span>
              </>
            )}
          </button>
        </div>

        {/* Two-Column Split Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Typographic Hierarchy */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-medium text-sky-600 dark:text-sky-400 mb-3">
              {PORTFOLIO_PROFILE.degree} · {PORTFOLIO_PROFILE.department}
            </p>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight leading-[1.14] text-slate-900 dark:text-white mb-5">
              Hello, I&apos;m {PORTFOLIO_PROFILE.name}
            </h1>

            <p className="text-lg sm:text-xl font-medium text-slate-700 dark:text-slate-200 leading-relaxed mb-4 max-w-2xl">
              {PORTFOLIO_PROFILE.roleHeadline}
            </p>

            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-8 max-w-xl">
              {PORTFOLIO_PROFILE.heroDescription}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-lg bg-sky-600 hover:bg-sky-500 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </button>

              <a
                href="#projects"
                onClick={handleProjectsScroll}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0E1B36] text-slate-900 dark:text-white hover:border-sky-500 dark:hover:border-sky-400 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
              >
                <span>View My Projects</span>
                <ArrowDownRight className="w-4 h-4 text-sky-600 dark:text-sky-400" />
              </a>

              <div className="flex items-center gap-2.5 sm:ml-2">
                {renderSocialAction('linkedin')}
                {renderSocialAction('github')}
              </div>
            </div>
          </div>

          {/* Right Profile Photo Container */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex-1 flex flex-col rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E1B36]">
              <div className="relative flex-1 min-h-[320px] sm:min-h-[380px] bg-slate-100 dark:bg-[#0B1730] overflow-hidden">
                {!imageError ? (
                  <img
                    src={activePhotoSrc}
                    alt={`${PORTFOLIO_PROFILE.name} student profile portrait`}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-100 to-sky-50 dark:from-[#0E1B36] dark:to-[#081226]">
                    <div className="w-20 h-20 rounded-full border border-slate-300 dark:border-slate-700 flex items-center justify-center mb-4 text-sky-600 dark:text-sky-400">
                      <User className="w-9 h-9" />
                    </div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {PORTFOLIO_PROFILE.name}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                      Student Profile Photograph
                    </p>
                  </div>
                )}
              </div>

              {/* Clean Interactive Photo Customization Footer */}
              <div className="px-4 py-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 bg-white dark:bg-[#0E1B36]">
                <span className="text-xs text-slate-600 dark:text-slate-300 truncate">
                  {customPhoto ? 'Custom profile photo active' : 'Default placeholder photo'}
                </span>

                <div className="flex items-center gap-2 shrink-0">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="sr-only"
                    aria-label="Upload your own profile photo"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-sky-500 dark:hover:border-sky-400 transition-colors whitespace-nowrap"
                  >
                    <Camera className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                    <span>Upload Photo</span>
                  </button>

                  {customPhoto && (
                    <button
                      type="button"
                      onClick={() => {
                        setImageError(false);
                        onResetPhoto();
                      }}
                      title="Reset to default portrait"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-md text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
