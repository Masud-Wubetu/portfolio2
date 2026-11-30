import React, { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from 'react-icons/fi'
import { FaTelegramPlane, FaTiktok } from 'react-icons/fa'
import { personalInfo, navLinks, socialLinks } from '../../utils/constants'
import { scrollToSection } from '../../hooks/useScrollSpy'

const BG_MODES = ['grid', 'dots', 'blueprint', 'solid'];

const formatTime = (date) =>
  date.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [timeStr, setTimeStr] = useState(() => formatTime(new Date()));
  const [bgIndex, setBgIndex] = useState(0);

  const cycleBackground = useCallback(() => {
    setBgIndex((prev) => (prev + 1) % BG_MODES.length);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.bg = BG_MODES[bgIndex];
  }, [bgIndex]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeStr(formatTime(new Date()));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code !== 'Space') return;
      const tag = document.activeElement?.tagName;
      if (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        tag === 'BUTTON' ||
        tag === 'A' ||
        document.activeElement?.isContentEditable
      ) {
        return;
      }
      e.preventDefault();
      cycleBackground();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [cycleBackground]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const sectionId = href.replace('#', '');
    scrollToSection(sectionId);
  };

  return (
    <footer className="relative border-t border-slate-900/10 dark:border-white/10 text-slate-600 dark:text-slate-400 bg-white/60 dark:bg-slate-950/60 backdrop-blur-sm pt-20 pb-4 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.5 }}
        className="max-w-[1440px] mx-auto px-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-16">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#EFECE6] dark:bg-slate-900 rounded-xl flex items-center justify-center border border-slate-900/10 dark:border-white/10">
                <span className="text-primary font-medium tracking-tighter text-xl">
                  {personalInfo.name.charAt(0)}
                </span>
              </div>
              <h3 className="text-3xl font-medium tracking-tight text-slate-900 dark:text-white">
                {personalInfo.name.split(' ')[0]}{' '}
                <span className="text-primary">
                  {personalInfo.name.split(' ').slice(1).join(' ')}.
                </span>
              </h3>
            </div>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400 max-w-md">
              {personalInfo.tagline}
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target={social.name === 'Email' ? undefined : '_blank'}
                  rel={social.name === 'Email' ? undefined : 'noreferrer'}
                  className="w-11 h-11 rounded-xl bg-[#EFECE6] dark:bg-slate-900 border border-slate-900/10 dark:border-white/10 text-slate-700 dark:text-slate-300 flex items-center justify-center hover:border-slate-900/30 dark:hover:border-white/30 hover:text-slate-900 dark:hover:text-white transition-colors duration-200"
                  aria-label={social.name}
                >
                  {social.name === 'GitHub' && <FiGithub size={18} />}
                  {social.name === 'LinkedIn' && <FiLinkedin size={18} />}
                  {social.name === 'Telegram' && <FaTelegramPlane size={18} />}
                  {social.name === 'TikTok' && <FaTiktok size={17} />}
                  {social.name === 'Email' && <FiMail size={18} />}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h4 className="text-slate-900 dark:text-white font-medium uppercase tracking-widest text-xs mb-8">
              Navigation
            </h4>
            <ul className="space-y-4">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-medium transition-colors duration-200 flex items-center gap-2 group cursor-pointer"
                  >
                    <span className="w-0 h-[1px] bg-primary transition-all duration-200 group-hover:w-4" />
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <h4 className="text-slate-900 dark:text-white font-medium uppercase tracking-widest text-xs mb-8">
              Get in Touch
            </h4>
            <div className="space-y-6">
              <a href={`mailto:${personalInfo.email}`} className="block group">
                <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1 group-hover:text-slate-700 dark:group-hover:text-slate-200 transition-colors">
                  Email
                </p>
                <p className="text-xl font-medium text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                  {personalInfo.email}
                </p>
              </a>
              <div className="block">
                <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1">
                  Location
                </p>
                <p className="text-xl font-medium text-slate-900 dark:text-white">
                  {personalInfo.location}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Utility Row (Copyright + Space Tip + Live Clock + Back to Top) */}
        <div className="pt-8 pb-8 border-t border-slate-900/10 dark:border-white/10 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-sm font-mono text-slate-500 dark:text-slate-400">
            <p>© {currentYear} {personalInfo.name}</p>
          </div>

          {/* TIP Press Space to change background */}
          <button
            type="button"
            onClick={cycleBackground}
            title="Click or press Space to cycle background pattern"
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/80 dark:bg-slate-900/80 border border-slate-900/20 dark:border-white/15 text-xs font-mono text-slate-600 dark:text-slate-300 hover:border-slate-900/40 dark:hover:border-white/30 transition-colors cursor-pointer shadow-xs"
          >
            <span className="px-2 py-0.5 rounded-full bg-slate-900/5 dark:bg-white/10 text-[10px] font-semibold tracking-wider text-slate-700 dark:text-slate-200 uppercase">
              TIP
            </span>
            <span>Press</span>
            <kbd className="px-2 py-0.5 rounded-md bg-white dark:bg-slate-950 border border-slate-900/15 dark:border-white/20 text-slate-900 dark:text-white font-semibold shadow-2xs">
              Space
            </kbd>
            <span>to change background</span>
          </button>

          <div className="flex items-center gap-6">
            <span className="text-sm font-mono text-slate-500 dark:text-slate-400 tabular-nums">
              Still alive at {timeStr}
            </span>

            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="group flex items-center gap-2 text-xs font-mono font-medium text-slate-700 dark:text-slate-200 uppercase tracking-widest hover:text-primary transition-all cursor-pointer"
            >
              <div className="w-9 h-9 rounded-full border border-slate-900/15 dark:border-white/15 flex items-center justify-center group-hover:border-primary group-hover:-translate-y-0.5 transition-all">
                <FiArrowUp size={15} />
              </div>
            </button>
          </div>
        </div>
      </motion.div>

      {/* Giant Watermark Statement */}
      <div className="w-full overflow-hidden select-none pointer-events-none px-4 pt-2 pb-3">
        <p className="text-center font-black italic uppercase tracking-tight leading-[0.95] whitespace-nowrap text-[7.2vw] text-slate-900/[0.12] dark:text-white/[0.08]">
          LET&apos;S BUILD TOGETHER!
        </p>
      </div>
    </footer>
  )
}

export default Footer