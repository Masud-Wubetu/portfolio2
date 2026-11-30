import React from 'react'
import { FiMail, FiLinkedin, FiGithub } from 'react-icons/fi'
import { FaTelegramPlane } from 'react-icons/fa'
import { personalInfo, socialLinks } from '../../utils/constants'
import { scrollToSection } from '../../hooks/useScrollSpy'
import profilePicture from '../../assets/image.png'

const Hero = () => {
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
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-transparent pt-24 pb-16">
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <div className="text-left lg:col-span-7">
            <div className="mb-6 flex items-center">
              <span className="inline-flex items-center gap-2.5 text-sm font-mono uppercase tracking-widest text-slate-700 dark:text-slate-200 border border-slate-900/15 dark:border-white/15 bg-white/85 dark:bg-slate-900/85 px-3.5 py-1.5 rounded-full shadow-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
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
    </section>
  )
}

export default Hero
