import React from 'react'
import { testimonials } from '../../data/testimonials'

const Testimonials = () => {
  return (
    <section id="testimonials" className="relative py-28 bg-transparent">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="mb-14">
          <h3 className="text-xs font-mono text-zinc-400 uppercase tracking-widest mb-3">
            Endorsements
          </h3>
          <h2 className="text-4xl md:text-6xl font-medium tracking-tight text-white">
            Testimonials<span className="text-primary">.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((item) => (
            <blockquote
              key={item.id}
              className="rounded-2xl bg-zinc-900/50 border border-white/10 p-8 flex flex-col justify-between gap-8"
            >
              <p className="text-base md:text-lg text-zinc-200 leading-relaxed">
                "{item.quote}"
              </p>

              <footer className="flex items-center gap-4 pt-6 border-t border-white/10">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover border border-white/10"
                />
                <div>
                  <div className="text-white font-medium">{item.name}</div>
                  <div className="text-xs font-mono text-zinc-400">
                    {item.role} · {item.company} · {item.year}
                  </div>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
