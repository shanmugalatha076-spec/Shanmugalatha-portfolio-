import React, { useState } from 'react';
import {
  ArrowUp,
  CheckCircle2,
  Download,
  Eye,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Moon,
  Send,
  Sun,
} from 'lucide-react';
import {
  EDUCATION_TIMELINE,
  INTERNSHIP_EXPERIENCE,
  NAV_ITEMS,
  PORTFOLIO_PROFILE,
  VISIBLE_SKILL_CATEGORIES,
  type SocialLinks,
} from '../data/portfolioData';

interface ResumeAndContactProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onViewResume: () => void;
  onDownloadResume: () => void;
  socialLinks: SocialLinks;
  onOpenSocialModal: () => void;
}

interface ContactFormState {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

type ContactErrors = Partial<Record<keyof ContactFormState, string>>;

export const ResumeAndContact: React.FC<ResumeAndContactProps> = ({
  isDark,
  onToggleTheme,
  onViewResume,
  onDownloadResume,
  socialLinks,
  onOpenSocialModal,
}) => {
  const [form, setForm] = useState<ContactFormState>({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submittedData, setSubmittedData] = useState<ContactFormState | null>(null);

  const validate = (): ContactErrors => {
    const nextErrors: ContactErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (!form.phone.trim() || digitsOnly.length < 7 || digitsOnly.length > 15) {
      nextErrors.phone = 'Please enter a valid phone number (7–15 digits).';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setSubmittedData({ ...form });
    setForm({
      fullName: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    });
  };

  const handleFieldChange = (field: keyof ContactFormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.getElementById(href.replace('#', ''));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderSocialButton = (platform: 'linkedin' | 'github') => {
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
          aria-label={label}
          className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-sky-500 hover:text-sky-600 dark:hover:border-sky-400 dark:hover:text-sky-400 transition-colors"
        >
          <Icon className="w-4 h-4" />
          <span>{label}</span>
        </a>
      );
    }

    return (
      <button
        key={platform}
        type="button"
        onClick={onOpenSocialModal}
        className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-sky-500 hover:text-sky-600 dark:hover:border-sky-400 dark:hover:text-sky-400 transition-colors"
      >
        <Icon className="w-4 h-4" />
        <span>Add {label}</span>
      </button>
    );
  };

  return (
    <>
      {/* 8. Resume Section */}
      <section
        id="resume"
        className="py-20 border-b border-slate-200/80 dark:border-slate-800/80"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-sm font-medium text-sky-600 dark:text-sky-400 mb-2">
                07. Resume
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                Internship Portfolio Resume
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onViewResume}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0E1B36] text-slate-900 dark:text-white hover:border-sky-500 dark:hover:border-sky-400 transition-colors whitespace-nowrap shrink-0"
              >
                <Eye className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                <span>View Resume</span>
              </button>

              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-sky-600 hover:bg-sky-500 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume (PDF)</span>
              </button>
            </div>
          </div>

          <div className="p-6 sm:p-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E1B36] space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-sky-600 dark:text-sky-400 mb-2">
                Professional Summary
              </h3>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {PORTFOLIO_PROFILE.resumeSummary}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-slate-200/80 dark:border-slate-800/80">
              <div>
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
                  Education
                </h4>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  {EDUCATION_TIMELINE.map((edu) => (
                    <li key={edu.id}>
                      <span className="font-medium text-slate-900 dark:text-white">
                        {edu.degree}
                      </span>
                      {edu.department ? ` (${edu.department})` : ''} · {edu.institution} ·{' '}
                      <span className="font-mono tabular-nums">
                        {edu.scoreLabel}: {edu.scoreValue}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
                  Technical &amp; Web Design Skills
                </h4>
                <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
                  {VISIBLE_SKILL_CATEGORIES.slice(0, 4).map((cat) => (
                    <li key={cat.id}>
                      <span className="font-medium text-slate-900 dark:text-white">
                        {cat.title}:
                      </span>{' '}
                      {cat.items.join(', ')}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-slate-200/80 dark:border-slate-800/80">
              <div>
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-1.5">
                  Internship Experience
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {INTERNSHIP_EXPERIENCE.role} at {INTERNSHIP_EXPERIENCE.organization} ({INTERNSHIP_EXPERIENCE.duration}) — practicing HTML, CSS, JavaScript, and Web Design Tools.
                </p>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-1.5">
                  Projects Status
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  0 completed independent projects. Currently developing practical web pages in ongoing training and exploring AI Sign Care as a hackathon topic.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Contact Section */}
      <section id="contact" className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-sm font-medium text-sky-600 dark:text-sky-400 mb-2">
                  08. Contact
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-3">
                  Let&apos;s Connect for Internships
                </h2>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  I welcome internship opportunities, beginner developer roles, and collaborative learning projects.
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-200/80 dark:border-slate-800/80 text-sm text-slate-600 dark:text-slate-300">
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
                  <span>
                    {PORTFOLIO_PROFILE.college}, {PORTFOLIO_PROFILE.location}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
                  <span>Available for internship inquiries via this contact form</span>
                </div>
              </div>

              <div className="pt-2">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-3">
                  Professional Profiles
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  {renderSocialButton('linkedin')}
                  {renderSocialButton('github')}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="p-6 sm:p-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E1B36]">
                {submittedData ? (
                  <div className="py-8 text-center space-y-4">
                    <div className="w-12 h-12 mx-auto rounded-full bg-sky-50 dark:bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                      Message Ready &amp; Recorded
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
                      Thank you, {submittedData.fullName}. Your inquiry regarding &ldquo;{submittedData.subject}&rdquo; has been validated and captured.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                      <a
                        href={`mailto:?subject=${encodeURIComponent(submittedData.subject)}&body=${encodeURIComponent(
                          `From: ${submittedData.fullName}\nEmail: ${submittedData.email}\nPhone: ${submittedData.phone}\n\n${submittedData.message}`
                        )}`}
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg bg-sky-600 hover:bg-sky-500 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 transition-colors"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Open in Email App</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmittedData(null)}
                        className="inline-flex items-center px-4 py-2.5 text-sm font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-sky-500 transition-colors"
                      >
                        Send Another Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                        >
                          Full Name
                        </label>
                        <input
                          id="fullName"
                          type="text"
                          value={form.fullName}
                          onChange={(e) => handleFieldChange('fullName', e.target.value)}
                          placeholder="Your full name"
                          aria-invalid={Boolean(errors.fullName)}
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#081226] text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-500 dark:focus:border-sky-400"
                        />
                        {errors.fullName && (
                          <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                        >
                          Email Address
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={form.email}
                          onChange={(e) => handleFieldChange('email', e.target.value)}
                          placeholder="you@example.com"
                          aria-invalid={Boolean(errors.email)}
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#081226] text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-500 dark:focus:border-sky-400"
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                        >
                          Phone Number
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => handleFieldChange('phone', e.target.value)}
                          placeholder="+91 00000 00000"
                          aria-invalid={Boolean(errors.phone)}
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#081226] text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-500 dark:focus:border-sky-400"
                        />
                        {errors.phone && (
                          <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="subject"
                          className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                        >
                          Subject
                        </label>
                        <input
                          id="subject"
                          type="text"
                          value={form.subject}
                          onChange={(e) => handleFieldChange('subject', e.target.value)}
                          placeholder="Internship / Collaboration"
                          aria-invalid={Boolean(errors.subject)}
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#081226] text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-500 dark:focus:border-sky-400"
                        />
                        {errors.subject && (
                          <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                            {errors.subject}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => handleFieldChange('message', e.target.value)}
                        placeholder="Write your message or internship details..."
                        aria-invalid={Boolean(errors.message)}
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#081226] text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-500 dark:focus:border-sky-400 resize-y"
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-lg bg-sky-600 hover:bg-sky-500 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Footer */}
      <footer className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#060E1E]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-slate-200/80 dark:border-slate-800/80">
            <div>
              <p className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                {PORTFOLIO_PROFILE.name}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                {PORTFOLIO_PROFILE.department} · {PORTFOLIO_PROFILE.college},{' '}
                {PORTFOLIO_PROFILE.location}
              </p>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleScrollTo(e, item.href)}
                  className="text-sm text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 transition-colors whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              &copy; {new Date().getFullYear()} {PORTFOLIO_PROFILE.name}. All rights reserved.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-sky-500 transition-colors"
              >
                {isDark ? <Sun className="w-3.5 h-3.5 text-sky-400" /> : <Moon className="w-3.5 h-3.5 text-sky-600" />}
                <span>{isDark ? 'Light' : 'Dark'}</span>
              </button>

              {renderSocialButton('linkedin')}
              {renderSocialButton('github')}

              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg bg-slate-900 dark:bg-sky-500 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-sky-400 transition-colors whitespace-nowrap"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>Back to Top</span>
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
