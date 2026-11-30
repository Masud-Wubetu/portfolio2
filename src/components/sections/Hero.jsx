import React from 'react'
import { FiMail, FiLinkedin, FiGithub } from 'react-icons/fi';
import { personalInfo, socialLinks } from '../../utils/constants';
import { scrollToSection } from '../../hooks/useScrollSpy';
import FadeIn from '../animations/FadeIn';
import { motion } from 'framer-motion';
import profilePicture from '../../assets/image.png'

const Hero = () => {
  const githubUrl = socialLinks.find((s) => s.name === 'GitHub')?.url;
  const linkedinUrl = socialLinks.find((s) => s.name === 'LinkedIn')?.url;

  return (
    <section id="home" className='relative min-h-screen flex items-center overflow-hidden bg-transparent pt-20'>
      {/* content container */}
      <div className='relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-20 w-full'>
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-16 items-center'>

          {/*Left column - content */}
          <div className='text-left lg:col-span-7'>
            <FadeIn delay={0}>
              <div className="mb-6 flex items-center">
                <span className="text-sm font-mono uppercase tracking-widest text-slate-600 border border-slate-900/10 bg-white/80 px-3 py-1.5 rounded-md shadow-xs">
                  {personalInfo.title}
                </span>
              </div>
            </FadeIn>

            <FadeIn delay={100}>
              <h1 className='text-5xl md:text-7xl font-medium tracking-tight text-slate-900 mb-6'>
                I am <span className="relative inline-block">
                  {personalInfo.name.split(' ')[0]}
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute -bottom-2 left-0 w-full h-1 bg-primary rounded-full origin-left"
                  />
                </span> {personalInfo.name.split(' ').slice(1).join(' ')}
              </h1>
            </FadeIn>

            <FadeIn delay={200}>
              <p className="mb-10 text-xl md:text-2xl text-slate-600 leading-relaxed max-w-2xl">
                {personalInfo.tagline}
              </p>
            </FadeIn>

            <FadeIn delay={300}>
              <div className="flex items-center gap-6 mb-10">
                <a
                  href={`mailto:${personalInfo.email}`}
                  aria-label="Email"
                  className="text-slate-500 hover:text-slate-900 transition-colors duration-200"
                >
                  <FiMail className="w-6 h-6" />
                </a>
                {linkedinUrl && (
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="text-slate-500 hover:text-slate-900 transition-colors duration-200"
                  >
                    <FiLinkedin className="w-6 h-6" />
                  </a>
                )}
                {githubUrl && (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="text-slate-500 hover:text-slate-900 transition-colors duration-200"
                  >
                    <FiGithub className="w-6 h-6" />
                  </a>
                )}
              </div>
            </FadeIn>

            <FadeIn delay={400}>
              <div className='flex flex-wrap items-center gap-4'>
                <button
                  onClick={() => scrollToSection('contact')}
                  className='px-7 py-3 rounded-lg bg-[#0F172A] text-white hover:bg-slate-800 transition-colors duration-200 font-mono text-sm font-medium tracking-wide uppercase shadow-sm'
                >
                  Let's Talk
                </button>
                <a
                  href={personalInfo.resume}
                  target="_blank"
                  rel="noreferrer"
                  className='px-7 py-3 rounded-lg border border-slate-900/15 bg-white/80 text-slate-700 hover:text-slate-900 hover:border-slate-900/30 hover:bg-white transition-colors duration-200 font-mono text-sm tracking-wide uppercase'
                >
                  Download CV
                </a>
              </div>
            </FadeIn>
          </div>

          <div className='lg:col-span-5 flex justify-center lg:justify-end'>
            <FadeIn delay={300}>
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className='relative group'
              >
                <div className='relative overflow-hidden rounded-2xl w-[320px] h-[400px] md:w-[400px] md:h-[500px] border border-slate-900/10 group-hover:border-primary/40 transition-colors bg-white shadow-md flex items-center justify-center'>
                  <img
                    src={profilePicture}
                    alt={personalInfo.name}
                    className='w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500'
                  />
                </div>
              </motion.div>
            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Hero