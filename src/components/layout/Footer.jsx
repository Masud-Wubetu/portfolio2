import React from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from 'react-icons/fi'
import { personalInfo, navLinks, socialLinks } from '../../utils/constants'
import { scrollToSection } from '../../hooks/useScrollSpy'

const Footer = () => {
  const currentYear = new Date().getFullYear()
  
  const handleNavClick = (e, href) => {
    e.preventDefault();
    const sectionId = href.replace('#', '');
    scrollToSection(sectionId);
  }

  return (
    <footer className="relative border-t border-slate-900/10 dark:border-white/10 text-slate-600 dark:text-slate-400 bg-white/75 dark:bg-slate-950/75 backdrop-blur-sm pt-24 pb-12 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.5 }}
        className="max-w-[1440px] mx-auto px-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-20">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#EFECE6] dark:bg-slate-900 rounded-xl flex items-center justify-center border border-slate-900/10 dark:border-white/10">
                <span className="text-primary font-medium tracking-tighter text-xl">
                  {personalInfo.name.charAt(0)}
                </span>
              </div>
              <h3 className="text-3xl font-medium tracking-tight text-slate-900 dark:text-white">
                {personalInfo.name.split(' ')[0]} <span className="text-primary">{personalInfo.name.split(' ').slice(1).join(' ')}.</span>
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
                  {social.name === 'Email' && <FiMail size={18} />}
                </a>
              ))}
            </div>
          </div>
          
          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h4 className="text-slate-900 dark:text-white font-medium uppercase tracking-widest text-xs mb-8">Navigation</h4>
            <ul className="space-y-4">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <button 
                    onClick={(e) => handleNavClick(e, link.href)} 
                    className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-medium transition-colors duration-200 flex items-center gap-2 group"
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
            <h4 className="text-slate-900 dark:text-white font-medium uppercase tracking-widest text-xs mb-8">Get in Touch</h4>
            <div className="space-y-6">
              <a href={`mailto:${personalInfo.email}`} className="block group">
                <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1 group-hover:text-slate-700 dark:group-hover:text-slate-200 transition-colors">Email</p>
                <p className="text-xl font-medium text-slate-900 dark:text-white group-hover:text-primary transition-colors">{personalInfo.email}</p>
              </a>
              <div className="block">
                <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1">Location</p>
                <p className="text-xl font-medium text-slate-900 dark:text-white">{personalInfo.location}</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="pt-12 border-t border-slate-900/10 dark:border-white/10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
            <p>© {currentYear} {personalInfo.name}</p>
            <span className="w-1 h-1 rounded-full bg-slate-400 dark:bg-slate-600" />
            <p>Built by {personalInfo.name}</p>
          </div>
          
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group flex items-center gap-3 text-sm font-medium text-slate-900 dark:text-white uppercase tracking-widest hover:text-primary transition-all cursor-pointer"
          >
            Back to Top
            <div className="w-10 h-10 rounded-full border border-slate-900/15 dark:border-white/15 flex items-center justify-center group-hover:border-primary group-hover:-translate-y-0.5 transition-all">
              <FiArrowUp size={16} />
            </div>
          </button>
        </div>
      </motion.div>
    </footer>
  )
}

export default Footer