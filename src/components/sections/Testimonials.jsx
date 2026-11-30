import React from 'react'
import { motion } from 'framer-motion'
import { testimonials } from '../../data/testimonials'

const Testimonials = () => {
  return (
    <section id="testimonials" className="relative py-28 bg-transparent">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="mb-14">
          <h3 className="text-sm font-mono text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-3">
            Endorsements
          </h3>
          <h2 className="text-5xl md:text-7xl font-medium tracking-tight text-slate-900 dark:text-white">
            Testimonials<span className="text-primary">.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((item, idx) => (
            <motion.blockquote
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              className="rounded-2xl bg-white/90 dark:bg-slate-900/75 border border-slate-900/10 dark:border-white/10 shadow-sm hover:shadow-md transition-shadow p-8 flex flex-col justify-between gap-8"
            >
              <p className="text-lg md:text-xl text-slate-700 dark:text-slate-200 leading-relaxed">
                "{item.quote}"
              </p>

              <footer className="flex items-center gap-4 pt-6 border-t border-slate-900/10 dark:border-white/10">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover border border-slate-900/10 dark:border-white/10"
                />
                <div>
                  <div className="text-slate-900 dark:text-white font-medium">{item.name}</div>
                  <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {item.role} · {item.company} · {item.year}
                  </div>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
