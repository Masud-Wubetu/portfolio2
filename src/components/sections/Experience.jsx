import React, { useRef, useState } from 'react'
import { motion, useScroll, AnimatePresence } from 'framer-motion'
import { experiences } from '../../data/experience'

const ExperienceItem = ({ exp, index }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="relative grid grid-cols-[1fr] md:grid-cols-[110px_24px_1fr] gap-4 md:gap-6 pb-16 last:pb-0"
    >
      {/* Left: Stacked Monospace Date */}
      <div className="md:text-right pt-1 font-mono text-[11px] leading-snug tracking-wider text-slate-500 dark:text-slate-400 uppercase pl-8 md:pl-0">
        <div>{exp.dateTop}</div>
        {exp.dateBottom && <div>{exp.dateBottom}</div>}
      </div>

      {/* Center: Timeline Dot (aligned on mobile & desktop) */}
      <div className="absolute left-0 top-1.5 md:static md:flex md:justify-center md:pt-1.5 z-10">
        <span
          className={`block w-3 h-3 rounded-full border-2 ${
            exp.current
              ? 'bg-[#0F172A] dark:bg-white border-primary ring-4 ring-primary/15'
              : 'bg-slate-300 dark:bg-slate-600 border-[#EFECE6] dark:border-[#0B0F17]'
          }`}
        />
      </div>

      {/* Right: Editorial Content */}
      <div className="pl-8 md:pl-0">
        <h3 className="text-xl md:text-2xl font-medium tracking-tight text-slate-900 dark:text-white">
          {exp.role}{' '}
          <span className="text-slate-500 dark:text-slate-400 font-normal">
            · {exp.company}
          </span>
        </h3>
        <p className="text-sm font-mono text-slate-500 dark:text-slate-400 mt-1 mb-4">
          {exp.subtitle}
        </p>

        <p className="text-base md:text-lg text-slate-700 dark:text-slate-300 leading-relaxed mb-4 max-w-3xl">
          {exp.summary}
        </p>

        <ul className="space-y-2 mb-4 max-w-3xl">
          {exp.bullets.map((bullet, i) => (
            <li
              key={i}
              className="flex items-start gap-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed"
            >
              <span className="mt-2.5 w-1 h-1 rounded-full bg-slate-400 dark:bg-slate-500 shrink-0" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        {exp.more && (
          <div className="mb-4">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="text-sm font-mono text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer inline-flex items-center gap-1"
            >
              <span>More from this role</span>
              <span className={`inline-block transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}>
                ▾
              </span>
            </button>
            <AnimatePresence initial={false}>
              {expanded && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden text-sm text-slate-600 dark:text-slate-400 leading-relaxed mt-2 max-w-3xl"
                >
                  {exp.more}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Pill Tags */}
        <div className="flex flex-wrap gap-2 pt-1">
          {exp.tags.map((tag) => (
            <span
              key={tag}
              className="px-3.5 py-1 rounded-full bg-white/80 dark:bg-slate-900/80 border border-slate-900/15 dark:border-white/15 text-xs font-mono text-slate-700 dark:text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
};

const Experience = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 70%', 'end 80%'],
  });

  return (
    <section id="experience" className="relative py-28 bg-transparent">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h3 className="text-sm font-mono text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-3">
            Career
          </h3>
          <h2 className="text-5xl md:text-7xl font-medium tracking-tight text-slate-900 dark:text-white mb-5">
            Experience<span className="text-primary">.</span>
          </h2>
          <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 font-normal leading-relaxed max-w-3xl">
            Newest first. Full-stack systems, AI tool marketplaces, and regional digital products.
          </p>
        </motion.div>

        {/* Editorial Timeline */}
        <div ref={containerRef} className="relative max-w-5xl">
          {/* Base vertical line */}
          <div className="absolute left-[5px] md:left-[145px] top-2 bottom-2 w-[1px] bg-slate-900/15 dark:bg-white/15" />

          {/* Animated scroll-progress line */}
          <motion.div
            style={{ scaleY: scrollYProgress }}
            className="absolute left-[5px] md:left-[145px] top-2 bottom-2 w-[2px] bg-[#0F172A] dark:bg-white origin-top"
          />

          <div>
            {experiences.map((exp, idx) => (
              <ExperienceItem key={exp.id} exp={exp} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
