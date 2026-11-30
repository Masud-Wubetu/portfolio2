import React, { useEffect, useState } from 'react'
import { Code, Menu, X } from 'lucide-react'
import { motion } from 'framer-motion'
import { navLinks, personalInfo } from '../../utils/constants'
import { useScrollSpy, scrollToSection } from '../../hooks/useScrollSpy'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isAutoScrolling, setIsAutoScrolling] = useState(false);

  // Strip '#' from hrefs for scroll spy
  const sectionIds = navLinks.map(link => link.href.replace('#', ''));
  const activeSection = useScrollSpy(sectionIds);

  useEffect(() => {
    const handleScroll = () => {
      if (isAutoScrolling) return;

      const currentScrollY = window.scrollY;
      
      // Scrolled state for background
      setIsScrolled(currentScrollY > 20);

      // Visibility logic (Hide on scroll down, show on scroll up)
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);

      // Scroll progress logic
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      setScrollProgress(scrolled);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY, isAutoScrolling]);

  const handleNavClick = (href) => {
    setIsAutoScrolling(true);
    setIsVisible(true);
    setIsMenuOpen(false);

    const sectionId = href.replace('#', '');
    scrollToSection(sectionId);

    // Reset auto-scrolling flag after animation completes
    setTimeout(() => {
      setIsAutoScrolling(false);
      setLastScrollY(window.scrollY);
    }, 1000); // Wait for smooth scroll to finish
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[1000] w-full transition-all duration-500 ease-in-out ${isScrolled
        ? 'py-4 bg-[#EFECE6]/85 backdrop-blur-xl border-b border-slate-900/10 shadow-sm'
        : 'py-6 bg-transparent'
        } ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}
      style={{ transform: `translate3d(0, ${isVisible ? '0' : '-100%'}, 0)` }}
    >
      {/* Scroll Progress Bar */}
      <div className='absolute top-0 left-0 h-[3px] bg-primary transition-all duration-150 ease-out'
        style={{ width: `${scrollProgress}%` }} />

      <div className='max-w-[1440px] mx-auto px-8'>

        <div className='flex items-center justify-between'>
          {/* logo */}
          <div className='flex items-center gap-4 group cursor-pointer'
            onClick={() => handleNavClick('#home')}>
            <div className='p-2.5 bg-transparent rounded-xl group-hover:bg-primary/10 transition-colors duration-300'>
              <Code className='w-7 h-7 text-primary' />
            </div>

            <button
              className='text-3xl font-medium text-slate-900 hover:text-primary transition-all duration-300'
              aria-label='Home'
            >
              {personalInfo.name.split(' ')[0]}<span className='text-primary'>.</span>
            </button>
          </div>

          {/* desktop navigation */}
          <div className='hidden md:flex items-center'>
            <div className='flex items-center gap-1 bg-white/80 p-1.5 rounded-full border border-slate-900/10 backdrop-blur-md shadow-xs'>
              {navLinks.map((link) => {
                const sectionId = link.href.replace('#', '');
                const isActive = activeSection === sectionId;

                return (
                  <button
                    key={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className={`px-5 py-2 rounded-full text-sm font-mono font-medium tracking-wide transition-colors duration-200 relative cursor-pointer ${isActive
                      ? 'text-white'
                      : 'text-slate-600 hover:text-slate-900'
                      }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNav"
                        className='absolute inset-0 bg-[#0F172A] rounded-full shadow-xs'
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className='relative z-10'>{link.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* CTA button */}
          <div className='hidden md:flex items-center gap-6'>
            <button
              onClick={() => handleNavClick('#contact')}
              className='group relative px-7 py-3 rounded-xl bg-[#0F172A] hover:bg-slate-800 transition-all duration-300 shadow-sm'
            >
              <span className='relative text-sm font-mono font-medium tracking-wider text-white flex items-center gap-3'>
                HIRE ME
                <div className='w-2 h-2 rounded-full bg-emerald-400' />
              </span>
            </button>
          </div>

          {/* mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className='md:hidden p-2 text-slate-900 hover:bg-slate-900/5 rounded-lg transition-all'
            aria-label='Toggle menu'
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className='w-7 h-7' /> : <Menu className='w-7 h-7' />}
          </button>
        </div>
      </div>

      {/* mobile menu */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 transition-all duration-500 ease-in-out border-b border-slate-900/10 overflow-hidden ${isMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
          }`}
      >
        <div className='bg-[#EFECE6]/95 backdrop-blur-2xl px-8 py-8 flex flex-col gap-3'>
          {navLinks.map((link) => {
            const sectionId = link.href.replace('#', '');
            const isActive = activeSection === sectionId;

            return (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`text-left px-5 py-3.5 rounded-xl text-base font-mono font-medium transition-colors duration-200 ${isActive
                  ? 'bg-[#0F172A] text-white'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-900/5'
                  }`}
              >
                {link.name}
              </button>
            );
          })}
          <button
            onClick={() => handleNavClick('#contact')}
            className='w-full px-8 py-5 bg-[#0F172A] text-white text-xl font-medium rounded-2xl hover:bg-slate-800 transition-all mt-4'
          >
            Hire me
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar