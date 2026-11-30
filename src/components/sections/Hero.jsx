import React, { useRef, useState } from 'react'
import { FiMail, FiLinkedin, FiGithub } from 'react-icons/fi'
import { FaTelegramPlane } from 'react-icons/fa'
import {
  SiReact,
  SiNextdotjs,
  SiPython,
  SiGo,
  SiTypescript,
  SiNodedotjs,
} from 'react-icons/si'
import { ArrowDown } from 'lucide-react'
import { motion } from 'framer-motion'
import { personalInfo, socialLinks } from '../../utils/constants'
import { scrollToSection } from '../../hooks/useScrollSpy'
import profilePicture from '../../assets/image.png'

const floatingTechs = [
  { name: 'Python', icon: SiPython, color: '#3776AB', pos: { top: '-18px', right: '-18px' }, rotate: 6, delay: 0.2 },
  { name: 'React', icon: SiReact, color: '#61DAFB', pos: { top: '26%', left: '-26px' }, rotate: -6, delay: 0.5 },
  { name: 'Go', icon: SiGo, color: '#00ADD8', pos: { bottom: '28%', right: '-26px' }, rotate: 7, delay: 0.8 },
  { name: 'TypeScript', icon: SiTypescript, color: '#3178C6', pos: { bottom: '-18px', left: '-16px' }, rotate: -5, delay: 1.1 },
  { name: 'Next.js', icon: SiNextdotjs, color: '#ffffff', pos: { top: '-20px', left: '16%' }, rotate: -4, delay: 0.4 },
  { name: 'Node.js', icon: SiNodedotjs, color: '#339933', pos: { bottom: '-20px', right: '16%' }, rotate: 5, delay: 0.9 },
];

const Hero = () => {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState('');

  const githubUrl = socialLinks.find((s) => s.name === 'GitHub')?.url;
  const linkedinUrl = socialLinks.find((s) => s.name === 'LinkedIn')?.url;
  const telegramUrl = socialLinks.find((s) => s.name === 'Telegram')?.url;

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    setTilt(`rotateX(${-y * 7}deg) rotateY(${x * 7}deg)`);
  };

  const handleMouseLeave = () => {
    setTilt('rotateX(0deg) rotateY(0deg)');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
    },
  };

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
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-left lg:col-span-7"
          >
            {/* Role Badge */}
            <motion.div variants={itemVariants} className="mb-6 flex items-center">
              <span className="inline-flex items-center gap-2.5 text-sm font-mono uppercase tracking-widest text-slate-700 dark:text-slate-200 border border-slate-900/15 dark:border-white/15 bg-white/85 dark:bg-slate-900/85 backdrop-blur-sm px-3.5 py-1.5 rounded-full shadow-xs">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                {personalInfo.title}
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-5xl sm:text-6xl md:text-7xl font-medium tracking-tight text-slate-900 dark:text-white mb-6 leading-[1.05]"
            >
              I am{' '}
              <span className="relative inline-block">
                {personalInfo.name.split(' ')[0]}
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.75, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute -bottom-1.5 left-0 w-full h-1.5 bg-primary rounded-full origin-left"
                />
              </span>{' '}
              {personalInfo.name.split(' ').slice(1).join(' ')}
            </motion.h1>

            {/* Tagline */}
            <motion.p
              variants={itemVariants}
              className="mb-9 text-xl md:text-2xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl"
            >
              {personalInfo.tagline}
            </motion.p>

            {/* Social Icons */}
            <motion.div variants={itemVariants} className="flex items-center gap-4 mb-10">
              {socialIcons.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noreferrer' : undefined}
                    aria-label={item.label}
                    whileHover={{ y: -3, scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                    className="w-11 h-11 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-900/10 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-white hover:border-primary/40 flex items-center justify-center shadow-xs transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                );
              })}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4">
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollToSection('contact')}
                className="px-7 py-3.5 rounded-xl bg-[#0F172A] dark:bg-white text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors duration-200 font-mono text-sm font-medium tracking-wide uppercase shadow-sm cursor-pointer"
              >
                Let&apos;s Talk
              </motion.button>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                href={personalInfo.resume}
                target="_blank"
                rel="noreferrer"
                className="px-7 py-3.5 rounded-xl border border-slate-900/15 dark:border-white/15 bg-white/85 dark:bg-slate-900/85 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white hover:border-slate-900/30 dark:hover:border-white/30 transition-colors duration-200 font-mono text-sm tracking-wide uppercase shadow-xs"
              >
                Download CV
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Column - 3D Tilt Portrait + Floating Brand Tech Icons */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end perspective-[1600px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                transform: tilt || 'rotateX(0deg) rotateY(0deg)',
                transition: tilt ? 'transform 0.1s ease-out' : 'transform 0.5s ease-out',
                transformStyle: 'preserve-3d',
              }}
              className="relative"
            >
              {/* Rotating Blueprint Dashed Frame */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
                className="hidden sm:block absolute -inset-7 rounded-[2.2rem] border border-dashed border-primary/25 dark:border-primary/30 pointer-events-none"
              />

              {/* Portrait Card */}
              <div
                style={{ transform: 'translateZ(20px)' }}
                className="group relative overflow-hidden rounded-3xl w-[300px] h-[380px] sm:w-[340px] sm:h-[430px] md:w-[390px] md:h-[480px] border border-slate-900/15 dark:border-white/15 group-hover:border-primary/50 transition-colors bg-white dark:bg-slate-900 shadow-[0_20px_50px_rgba(15,23,42,0.16)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center justify-center"
              >
                <img
                  src={profilePicture}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Floating Brand-Colored Tech Icons (matching Digital Works & Skills) */}
              {floatingTechs.map((tech) => {
                const Icon = tech.icon;
                return (
                  <motion.div
                    key={tech.name}
                    title={tech.name}
                    style={{
                      ...tech.pos,
                      transform: 'translateZ(60px)',
                    }}
                    animate={{
                      y: [0, -6, 0],
                      rotate: [tech.rotate, tech.rotate * -0.5, tech.rotate],
                    }}
                    transition={{
                      duration: 4.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: tech.delay,
                    }}
                    whileHover={{
                      scale: 1.25,
                      transition: { type: 'spring', stiffness: 500, damping: 16 },
                    }}
                    className="hidden sm:flex absolute z-20 p-3 bg-[#0F172A]/90 dark:bg-[#111827]/95 backdrop-blur-md rounded-2xl shadow-[0_10px_25px_rgba(15,23,42,0.28)] border border-white/15 items-center justify-center cursor-pointer"
                  >
                    <Icon className="w-6 h-6" style={{ color: tech.color }} />
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Down Cue */}
      <motion.button
        type="button"
        onClick={() => scrollToSection('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        aria-label="Scroll to about section"
        className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400 hover:text-primary transition-colors cursor-pointer"
      >
        <span>Scroll</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-4 h-4" />
        </motion.span>
      </motion.button>
    </section>
  )
}

export default Hero
