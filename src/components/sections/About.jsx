import React from 'react'
import { motion } from 'framer-motion'
import { Layers, Cpu, Terminal, MapPin, Send } from 'lucide-react'
import { personalInfo, socialLinks } from '../../utils/constants'

const focusAreas = [
  {
    icon: Layers,
    title: 'Full-Stack Systems',
    detail: 'React, Next.js, TypeScript, Node.js, Go, Django, and PostgreSQL.',
  },
  {
    icon: Cpu,
    title: 'AI & Machine Learning',
    detail: 'Applied ML pipelines, LLM tooling, and intelligent product features.',
  },
  {
    icon: Terminal,
    title: 'Problem Solving',
    detail: 'Clean architecture, algorithmic efficiency, and maintainable codebases.',
  },
];

const About = () => {
  const telegramUrl = socialLinks.find((s) => s.name === 'Telegram')?.url;

  return (
    <section id="about" className="relative py-28 bg-transparent">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-14">
          <h3 className="text-sm font-mono text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-3">
            About
          </h3>
          <h2 className="text-5xl md:text-7xl font-medium tracking-tight text-slate-900 dark:text-white mb-5">
            About <span className="text-primary">Me.</span>
          </h2>
          <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 font-normal leading-relaxed max-w-3xl">
            I build reliable software systems and applied AI/ML products with a focus on clarity, performance, and real-world impact.
          </p>
        </div>

        {/* 2-Column Content + Focus Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Bio */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-5">
              {personalInfo.bio.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-lg md:text-xl text-slate-600 dark:text-slate-300 leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-4 text-sm font-mono text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/80 dark:bg-slate-900/75 border border-slate-900/10 dark:border-white/10">
                <MapPin className="w-4 h-4 text-primary" />
                {personalInfo.location}
              </span>
              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/80 dark:bg-slate-900/75 border border-slate-900/10 dark:border-white/10">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                3+ Years Engineering Experience
              </span>
              {telegramUrl && (
                <a
                  href={telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/80 dark:bg-slate-900/75 border border-slate-900/10 dark:border-white/10 hover:border-primary/50 hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  <Send className="w-3.5 h-3.5 text-primary" />
                  Thoughts on @traveler_dev
                </a>
              )}
            </div>
          </div>

          {/* Right: Core Focus Pillars */}
          <div className="lg:col-span-5 space-y-4">
            {focusAreas.map((area) => {
              const Icon = area.icon;
              return (
                <motion.div
                  key={area.title}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-2xl bg-white/90 dark:bg-slate-900/75 border border-slate-900/10 dark:border-white/10 p-6 shadow-xs hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#EFECE6] dark:bg-slate-950 border border-slate-900/10 dark:border-white/10 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-lg font-medium text-slate-900 dark:text-white mb-1">
                        {area.title}
                      </h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {area.detail}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About