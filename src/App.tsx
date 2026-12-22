import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutAndSkills } from './components/AboutAndSkills';
import { ProjectsAndEducation } from './components/ProjectsAndEducation';
import { ResumeAndContact } from './components/ResumeAndContact';
import { ResumeModal, SocialLinksModal } from './components/Modals';
import { type SocialLinks } from './data/portfolioData';
import { downloadResumePdf } from './utils/resumePdf';

const THEME_STORAGE_KEY = 'portfolio_theme_mode';
const PHOTO_STORAGE_KEY = 'portfolio_custom_photo';
const SOCIAL_STORAGE_KEY = 'portfolio_social_links';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'light') return false;
      return true;
    } catch {
      return true;
    }
  });

  const [customPhoto, setCustomPhoto] = useState<string | null>(() => {
    try {
      return localStorage.getItem(PHOTO_STORAGE_KEY);
    } catch {
      return null;
    }
  });

  const [socialLinks, setSocialLinks] = useState<SocialLinks>(() => {
    try {
      const raw = localStorage.getItem(SOCIAL_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SocialLinks>;
        return {
          linkedin: parsed.linkedin || '',
          github: parsed.github || '',
        };
      }
    } catch {
      // ignore storage read errors
    }
    return { linkedin: '', github: '' };
  });

  const [resumeOpen, setResumeOpen] = useState(false);
  const [socialModalOpen, setSocialModalOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // ignore storage write errors
    }
  }, [isDark]);

  const handleUploadPhoto = (dataUrl: string) => {
    setCustomPhoto(dataUrl);
    try {
      localStorage.setItem(PHOTO_STORAGE_KEY, dataUrl);
    } catch {
      // ignore storage quota errors
    }
  };

  const handleResetPhoto = () => {
    setCustomPhoto(null);
    try {
      localStorage.removeItem(PHOTO_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const handleSaveSocialLinks = (links: SocialLinks) => {
    setSocialLinks(links);
    try {
      localStorage.setItem(SOCIAL_STORAGE_KEY, JSON.stringify(links));
    } catch {
      // ignore
    }
  };

  const handleDownloadResume = () => {
    downloadResumePdf(socialLinks);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#081226] dark:text-slate-100 transition-colors duration-200">
      <Navbar />

      <main>
        <HeroSection
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          onDownloadResume={handleDownloadResume}
          customPhoto={customPhoto}
          onUploadPhoto={handleUploadPhoto}
          onResetPhoto={handleResetPhoto}
          socialLinks={socialLinks}
          onOpenSocialModal={() => setSocialModalOpen(true)}
        />

        <AboutAndSkills />

        <ProjectsAndEducation />

        <ResumeAndContact
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          onViewResume={() => setResumeOpen(true)}
          onDownloadResume={handleDownloadResume}
          socialLinks={socialLinks}
          onOpenSocialModal={() => setSocialModalOpen(true)}
        />
      </main>

      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
        onDownloadPdf={handleDownloadResume}
        socialLinks={socialLinks}
      />

      <SocialLinksModal
        isOpen={socialModalOpen}
        onClose={() => setSocialModalOpen(false)}
        socialLinks={socialLinks}
        onSave={handleSaveSocialLinks}
      />
    </div>
  );
}
