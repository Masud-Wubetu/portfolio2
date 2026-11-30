import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import { personalInfo } from '../../utils/constants'

const highlights = [
  { label: 'Experience', value: '3+ Years' },
  { label: 'Focus', value: 'Full-Stack & AI/ML' },
  { label: 'Core Stack', value: 'Python · Go · TypeScript · Next.js' },
  { label: 'Based In', value: personalInfo.location },
];

const About = () => {
  return (
    <section id="about" className="relative py-28 bg-transparent">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-12">
          <h3 className="text-sm font-mono text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-3">
            About
          </h3>
          <h2 className="text-5xl md:text-7xl font-medium tracking-tight text-slate-900 dark:text-white">
            About <span className="text-primary">Me.</span>
          </h2>
        </div>

        {/* Clean Editorial Bio */}
        <div className="max-w-4xl space-y-6 mb-14">
          {personalInfo.bio.map((paragraph, index) => (
            <p
              key={index}
              className="text-xl md:text-2xl text-slate-700 dark:text-slate-300 font-normal leading-relaxed"
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Minimalist Hairline Metadata Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 pt-10 border-t border-slate-900/15 dark:border-white/15">
          {highlights.map((item) => (
            <div key={item.label}>
              <p className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-2">
                {item.label}
              </p>
              <p className="text-base md:text-lg font-medium text-slate-900 dark:text-white">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        {/* Subtle Action Links */}
        <div className="mt-10 flex flex-wrap items-center gap-6 text-sm font-mono">
          <a
            href={personalInfo.resume}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-slate-900 dark:text-white hover:text-primary transition-colors"
          >
            Read Resume
            <ArrowUpRight className="w-4 h-4" />
          </a>
          {personalInfo.vlogUrl && (
            <a
              href={personalInfo.vlogUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-400 hover:text-primary transition-colors"
            >
              Traveler Dev Vlog (@traveler_dev)
              <ArrowUpRight className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </section>
  )
}

export default About
