import React, { useEffect, useState } from 'react'
import { FiMail, FiLinkedin, FiGithub } from 'react-icons/fi'
import { FaTelegramPlane } from 'react-icons/fa'
import { MousePointer2 } from 'lucide-react'
import { motion } from 'framer-motion'
import { personalInfo, socialLinks } from '../../utils/constants'
import { scrollToSection } from '../../hooks/useScrollSpy'
import profilePicture from '../../assets/image.png'

const formatLocalTime = (date) =>
  date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

const Hero = () => {
  const [localTime, setLocalTime] = useState(() => formatLocalTime(new Date()));

  useEffect(() => {
    const timer = setInterval(() => {
      setLocalTime(formatLocalTime(new Date()));
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  const githubUrl = socialLinks.find((s) => s.name === 'GitHub')?.url;
  const linkedinUrl = socialLinks.find((s) => s.name === 'LinkedIn')?.url;
  const telegramUrl = socialLinks.find((s) => s.name === 'Telegram')?.url;

  const socialIcons = [
    { href: `mailto:${personalInfo.email}`, label: 'Email', icon: FiMail, external: false },
    linkedinUrl && { href: linkedinUrl, label: 'LinkedIn', icon: FiLinkedin, external: true },
    githubUrl && { href: githubUrl, label: 'GitHub', icon: FiGithub, external: true },
    telegramUrl && { href: telegramUrl, label: 'Telegram (@savior78)', icon: FaTelegramPlane, external: true },
  ].filter(Boolean);

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-transparent pt-24">
      {/* Subtle Four-Corner Project Preview Cards + Cursor Callouts (Desktop xl+) */}
      <div className="hidden xl:block pointer-events-none select-none">
        {/* Top-Left Preview + Cursor Tag */}
        <motion.div
          animate={{ y: [0, -8, 0], rotate: [7, 5, 7] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-28 -left-10 w-52 opacity-90"
        >
          <div className="rounded-xl overflow-hidden border border-slate-900/15 dark:border-white/15 bg-white dark:bg-slate-900 shadow-lg">
            <img src="/image/Dat.png" alt="" className="w-full h-28 object-cover object-top" />
          </div>
          <motion.div
            animate={{ x: [0, 4, 0], y: [0, -3, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-4 -right-8 flex items-center gap-1"
          >
            <MousePointer2 className="w-4 h-4 text-slate-900 dark:text-white fill-white dark:fill-slate-900 -rotate-12" />
            <span className="px-3 py-1 rounded-full bg-[#2563EB] text-white text-xs font-mono font-medium shadow-md">
              Full-Stack Systems
            </span>
          </motion.div>
        </motion.div>

        {/* Top-Right Preview + Cursor Tag */}
        <motion.div
          animate={{ y: [0, 8, 0], rotate: [-7, -5, -7] }}
          transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
          className="absolute top-28 -right-10 w-52 opacity-90"
        >
          <div className="rounded-xl overflow-hidden border border-slate-900/15 dark:border-white/15 bg-white dark:bg-slate-900 shadow-lg">
            <img src="/image/Melodify.png" alt="" className="w-full h-28 object-cover object-top" />
          </div>
          <motion.div
            animate={{ x: [0, -4, 0], y: [0, -3, 0] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
            className="absolute -bottom-4 -left-10 flex items-center gap-1"
          >
            <span className="px-3 py-1 rounded-full bg-[#0D9488] text-white text-xs font-mono font-medium shadow-md">
              Product Builder
            </span>
            <MousePointer2 className="w-4 h-4 text-slate-900 dark:text-white fill-white dark:fill-slate-900 scale-x-[-1]" />
          </motion.div>
        </motion.div>

        {/* Bottom-Left Preview + Cursor Tag */}
        <motion.div
          animate={{ y: [0, 8, 0], rotate: [-8, -6, -8] }}
          transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
          className="absolute bottom-14 -left-8 w-56 opacity-90"
        >
          <div className="rounded-xl overflow-hidden border border-slate-900/15 dark:border-white/15 bg-white dark:bg-slate-900 shadow-lg">
            <img src="/image/Ethpay.png" alt="" className="w-full h-32 object-cover object-top" />
          </div>
          <motion.div
            animate={{ x: [0, 5, 0], y: [0, 3, 0] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
            className="absolute -top-4 -right-10 flex items-center gap-1"
          >
            <MousePointer2 className="w-4 h-4 text-slate-900 dark:text-white fill-white dark:fill-slate-900 -rotate-12" />
            <span className="px-3 py-1 rounded-full bg-[#FF5A36] text-white text-xs font-mono font-medium shadow-md">
              Software &amp; AI/ML
            </span>
          </motion.div>
        </motion.div>

        {/* Bottom-Right Preview + Cursor Tag */}
        <motion.div
          animate={{ y: [0, -8, 0], rotate: [7, 5, 7] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
          className="absolute bottom-14 -right-8 w-56 opacity-90"
        >
          <div className="rounded-xl overflow-hidden border border-slate-900/15 dark:border-white/15 bg-white dark:bg-slate-900 shadow-lg">
            <img src="/image/Paynova.png" alt="" className="w-full h-32 object-cover object-top" />
          </div>
          <motion.div
            animate={{ x: [0, -5, 0], y: [0, 3, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            className="absolute -top-5 -left-12 flex items-center gap-1"
          >
            <span className="px-3 py-1 rounded-full bg-[#A3E635] text-slate-950 text-xs font-mono font-medium shadow-md">
              Open to collaborate
            </span>
            <MousePointer2 className="w-4 h-4 text-slate-900 dark:text-white fill-white dark:fill-slate-900 scale-x-[-1]" />
          </motion.div>
        </motion.div>
      </div>

      {/* Main Framed Hero Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12 w-full flex-1 flex items-center lg:border-x lg:border-dashed lg:border-slate-900/10 lg:dark:border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center w-full">
          {/* Left Column - Content */}
          <div className="text-left lg:col-span-7">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 px-3.5 py-1.5 rounded-full shadow-xs">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                Available for projects
              </span>
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-slate-700 dark:text-slate-200 border border-slate-900/15 dark:border-white/15 bg-white/85 dark:bg-slate-900/85 px-3.5 py-1.5 rounded-full shadow-xs">
                {personalInfo.title}
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl font-medium tracking-tight text-slate-900 dark:text-white mb-6 leading-[1.05]">
              I am{' '}
              <span className="relative inline-block">
                {personalInfo.name.split(' ')[0]}
                <span className="absolute -bottom-1.5 left-0 w-full h-1.5 bg-primary rounded-full" />
              </span>{' '}
              {personalInfo.name.split(' ').slice(1).join(' ')}
            </h1>

            <p className="mb-9 text-xl md:text-2xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              {personalInfo.tagline}
            </p>

            <div className="flex items-center gap-4 mb-10">
              {socialIcons.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noreferrer' : undefined}
                    aria-label={item.label}
                    className="w-11 h-11 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-900/10 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-white hover:border-primary/40 flex items-center justify-center shadow-xs transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => scrollToSection('contact')}
                className="px-7 py-3.5 rounded-xl bg-[#0F172A] dark:bg-white text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors duration-200 font-mono text-sm font-medium tracking-wide uppercase shadow-sm cursor-pointer"
              >
                Let&apos;s Talk
              </button>
              <a
                href={personalInfo.resume}
                target="_blank"
                rel="noreferrer"
                className="px-7 py-3.5 rounded-xl border border-slate-900/15 dark:border-white/15 bg-white/85 dark:bg-slate-900/85 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white hover:border-slate-900/30 dark:hover:border-white/30 transition-colors duration-200 font-mono text-sm tracking-wide uppercase shadow-xs"
              >
                Download CV
              </a>
            </div>
          </div>

          {/* Right Column - Static Clean Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative overflow-hidden rounded-2xl w-[300px] h-[380px] sm:w-[340px] sm:h-[430px] md:w-[390px] md:h-[480px] border border-slate-900/15 dark:border-white/15 bg-white dark:bg-slate-900 shadow-md flex items-center justify-center">
              <img
                src={profilePicture}
                alt={personalInfo.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Location & Live Time Strip */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full">
        <div className="flex items-center justify-between py-4 px-5 border-t border-x border-dashed border-slate-900/15 dark:border-white/15 bg-white/55 dark:bg-slate-900/55 backdrop-blur-xs text-xs font-mono text-slate-600 dark:text-slate-300">
          <span>{personalInfo.location}</span>
          <span className="tabular-nums">{localTime}</span>
        </div>
      </div>
    </section>
  )
}

export default Hero