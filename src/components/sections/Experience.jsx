import React from 'react'
import { motion } from 'framer-motion'
import { Briefcase, MapPin, Calendar } from 'lucide-react'
import { experiences } from '../../data/experience'

const Experience = () => {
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
            Work <span className="text-primary">Experience.</span>
          </h2>
          <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 font-normal leading-relaxed max-w-3xl">
            Production engineering across full-stack web platforms, AI tool marketplaces, and regional digital infrastructure.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative space-y-6 before:absolute before:left-5 md:before:left-6 before:top-4 before:bottom-4 before:w-[1px] before:bg-slate-900/15 dark:before:bg-white/15">
          {experiences.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative pl-14 md:pl-16"
            >
              {/* Timeline Dot */}
              <div
                className={`absolute left-[13px] md:left-[17px] top-7 w-3.5 h-3.5 rounded-full border-2 ${
                  exp.current
                    ? 'bg-emerald-500 border-[#EFECE6] dark:border-[#0B0F17] ring-4 ring-emerald-500/20'
                    : 'bg-slate-400 dark:bg-slate-500 border-[#EFECE6] dark:border-[#0B0F17]'
                }`}
              />

              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className="rounded-2xl bg-white/90 dark:bg-slate-900/75 border border-slate-900/10 dark:border-white/10 shadow-sm hover:shadow-md transition-shadow p-6 md:p-8"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 mb-1.5">
                      <h3 className="text-2xl font-medium tracking-tight text-slate-900 dark:text-white">
                        {exp.role}
                      </h3>
                      {exp.current && (
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                          Present
                        </span>
                      )}
                    </div>
                    <p className="text-base font-medium text-slate-700 dark:text-slate-200 flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-primary shrink-0" />
                      <span>
                        {exp.company} · <span className="text-slate-500 dark:text-slate-400 font-normal">{exp.type}</span>
                      </span>
                    </p>
                  </div>

                  <div className="flex flex-col md:items-end gap-1 text-xs font-mono text-slate-500 dark:text-slate-400 shrink-0">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <p className="text-base md:text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                  {exp.description}
                </p>

                {exp.highlight && (
                  <div className="mb-5 px-4 py-2.5 rounded-xl bg-[#EFECE6]/70 dark:bg-slate-950/70 border border-slate-900/10 dark:border-white/10 text-sm font-mono text-slate-700 dark:text-slate-300 inline-block">
                    Featured Work: <span className="font-semibold text-slate-900 dark:text-white">{exp.highlight}</span>
                  </div>
                )}

                <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-900/10 dark:border-white/10">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-lg bg-[#EFECE6] dark:bg-slate-950 border border-slate-900/10 dark:border-white/10 text-xs font-mono text-slate-700 dark:text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
