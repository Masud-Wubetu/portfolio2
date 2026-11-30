import React from 'react'
import { FiMail, FiLinkedin, FiGithub } from 'react-icons/fi';
import { personalInfo, socialLinks } from '../../utils/constants';
import { scrollToSection } from '../../hooks/useScrollSpy';
import FadeIn from '../animations/FadeIn';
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
                <span className="text-sm font-mono uppercase tracking-widest text-zinc-400 border border-white/10 bg-white/[0.03] px-3 py-1.5 rounded-md">
                  {personalInfo.title}
                </span>
              </div>
            </FadeIn>

            <FadeIn delay={100}>
              <h1 className='text-5xl md:text-7xl font-medium tracking-tight text-white mb-6'>
                I am <span className="relative inline-block">
                  {personalInfo.name.split(' ')[0]}
                  <span className="absolute -bottom-2 left-0 w-full h-1 bg-primary rounded-full"></span>
                </span> {personalInfo.name.split(' ').slice(1).join(' ')}
              </h1>
            </FadeIn>

            <FadeIn delay={200}>
              <p className="mb-10 text-lg md:text-xl text-zinc-300 leading-relaxed max-w-2xl">
                {personalInfo.tagline}
              </p>
            </FadeIn>

            <FadeIn delay={300}>
              <div className="flex items-center gap-6 mb-10">
                <a
                  href={`mailto:${personalInfo.email}`}
                  aria-label="Email"
                  className="text-zinc-400 hover:text-white transition-colors duration-200"
                >
                  <FiMail className="w-6 h-6" />
                </a>
                {linkedinUrl && (
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="text-zinc-400 hover:text-white transition-colors duration-200"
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
                    className="text-zinc-400 hover:text-white transition-colors duration-200"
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
                  className='px-7 py-3 rounded-lg bg-white text-zinc-950 hover:bg-zinc-200 transition-colors duration-200 font-mono text-sm font-medium tracking-wide uppercase'
                >
                  Let's Talk
                </button>
                <a
                  href={personalInfo.resume}
                  target="_blank"
                  rel="noreferrer"
                  className='px-7 py-3 rounded-lg border border-white/15 text-zinc-200 hover:text-white hover:border-white/30 hover:bg-white/[0.04] transition-colors duration-200 font-mono text-sm tracking-wide uppercase'
                >
                  Download CV
                </a>
              </div>
            </FadeIn>
          </div>

          <div className='lg:col-span-5 flex justify-center lg:justify-end'>
            <FadeIn delay={300}>
              <div className='relative group'>
                <div className='relative overflow-hidden rounded-2xl w-[320px] h-[400px] md:w-[400px] md:h-[500px] border border-white/10 group-hover:border-white/25 transition-colors bg-zinc-900 flex items-center justify-center'>
                  <img
                    src={profilePicture}
                    alt={personalInfo.name}
                    className='w-full h-full object-cover'
                  />
                </div>
              </div>
            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Hero