import React from 'react'
import { motion } from 'framer-motion'
import { testimonials } from '../../data/testimonials'

const Testimonials = () => {
  return (
    <section id="testimonials" className="relative py-28 bg-transparent">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="mb-14">
          <h3 className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-3">
            Endorsements
          </h3>
          <h2 className="text-4xl md:text-6xl font-medium tracking-tight text-slate-900">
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
              className="rounded-2xl bg-white/90 border border-slate-900/10 shadow-sm hover:shadow-md transition-shadow p-8 flex flex-col justify-between gap-8"
            >
              <p className="text-base md:text-lg text-slate-700 leading-relaxed">
                "{item.quote}"
              </p>

              <footer className="flex items-center gap-4 pt-6 border-t border-slate-900/10">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover border border-slate-900/10"
                />
                <div>
                  <div className="text-slate-900 font-medium">{item.name}</div>
                  <div className="text-xs font-mono text-slate-500">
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
