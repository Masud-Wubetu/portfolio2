import React, { useEffect, useState } from 'react'
import { Code, Menu, X, Sun, Moon } from 'lucide-react'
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
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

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
        ? 'py-4 bg-[#EFECE6]/85 dark:bg-[#0B0F17]/85 backdrop-blur-xl border-b border-slate-900/10 dark:border-white/10 shadow-sm'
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
              className='text-3xl font-medium text-slate-900 dark:text-white hover:text-primary transition-all duration-300'
              aria-label='Home'
            >
              {personalInfo.name.split(' ')[0]}<span className='text-primary'>.</span>
            </button>
          </div>

          {/* desktop navigation */}
          <div className='hidden md:flex items-center'>
            <div className='flex items-center gap-1 bg-white/80 dark:bg-slate-900/80 p-1.5 rounded-full border border-slate-900/10 dark:border-white/10 backdrop-blur-md shadow-xs'>
              {navLinks.map((link) => {
                const sectionId = link.href.replace('#', '');
                const isActive = activeSection === sectionId;

                return (
                  <button
                    key={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className={`px-5 py-2 rounded-full text-sm font-mono font-medium tracking-wide transition-colors duration-200 relative cursor-pointer ${isActive
                      ? 'text-white dark:text-slate-950'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNav"
                        className='absolute inset-0 bg-[#0F172A] dark:bg-white rounded-full shadow-xs'
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className='relative z-10'>{link.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* CTA + Theme Toggle */}
          <div className='hidden md:flex items-center gap-3'>
            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className='w-11 h-11 rounded-full bg-white/80 dark:bg-slate-900/80 border border-slate-900/10 dark:border-white/10 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white hover:border-slate-900/25 dark:hover:border-white/25 flex items-center justify-center transition-colors shadow-xs cursor-pointer'
            >
              {isDark ? <Sun className='w-4 h-4' /> : <Moon className='w-4 h-4' />}
            </button>
            <button
              onClick={() => handleNavClick('#contact')}
              className='group relative px-7 py-3 rounded-xl bg-[#0F172A] dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-200 transition-all duration-300 shadow-sm cursor-pointer'
            >
              <span className='relative text-sm font-mono font-medium tracking-wider text-white dark:text-slate-950 flex items-center gap-3'>
                HIRE ME
                <div className='w-2 h-2 rounded-full bg-emerald-400 dark:bg-emerald-600' />
              </span>
            </button>
          </div>

          {/* mobile controls */}
          <div className='md:hidden flex items-center gap-2'>
            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className='p-2 rounded-lg text-slate-900 dark:text-white hover:bg-slate-900/5 dark:hover:bg-white/10 transition-all'
            >
              {isDark ? <Sun className='w-6 h-6' /> : <Moon className='w-6 h-6' />}
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className='p-2 text-slate-900 dark:text-white hover:bg-slate-900/5 dark:hover:bg-white/10 rounded-lg transition-all'
              aria-label='Toggle menu'
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className='w-7 h-7' /> : <Menu className='w-7 h-7' />}
            </button>
          </div>
        </div>
      </div>

      {/* mobile menu */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 transition-all duration-500 ease-in-out border-b border-slate-900/10 dark:border-white/10 overflow-hidden ${isMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
          }`}
      >
        <div className='bg-[#EFECE6]/95 dark:bg-[#0B0F17]/95 backdrop-blur-2xl px-8 py-8 flex flex-col gap-3'>
          {navLinks.map((link) => {
            const sectionId = link.href.replace('#', '');
            const isActive = activeSection === sectionId;

            return (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`text-left px-5 py-3.5 rounded-xl text-base font-mono font-medium transition-colors duration-200 ${isActive
                  ? 'bg-[#0F172A] dark:bg-white text-white dark:text-slate-950'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-900/5 dark:hover:bg-white/5'
                  }`}
              >
                {link.name}
              </button>
            );
          })}
          <button
            onClick={() => handleNavClick('#contact')}
            className='w-full px-8 py-4 bg-[#0F172A] dark:bg-white text-white dark:text-slate-950 text-base font-mono font-medium rounded-xl hover:bg-slate-800 dark:hover:bg-slate-200 transition-all mt-2'
          >
            Hire me
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar