import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { FaTelegramPlane, FaTiktok } from 'react-icons/fa'
import { vlogChannels, recentVlogPosts } from '../../data/blog'

const Blog = () => {
  return (
    <section id="blog" className="relative py-28 bg-transparent">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-14">
          <h3 className="text-sm font-mono text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-3">
            Content &amp; Writing
          </h3>
          <h2 className="text-5xl md:text-7xl font-medium tracking-tight text-slate-900 dark:text-white mb-5">
            Blog <span className="text-primary">&amp; Channels.</span>
          </h2>
          <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 font-normal leading-relaxed max-w-3xl">
            Where I break down AI tools, share quick software &amp; IT tips, and document my engineering journey.
          </p>
        </div>

        {/* Channel Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {vlogChannels.map((channel) => {
            const isTelegram = channel.id === 'telegram-vlog';
            return (
              <motion.a
                key={channel.id}
                href={channel.url}
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="group rounded-2xl bg-white/90 dark:bg-slate-900/75 border border-slate-900/10 dark:border-white/10 hover:border-primary/40 shadow-sm hover:shadow-md transition-all p-8 flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-[#EFECE6] dark:bg-slate-950 border border-slate-900/10 dark:border-white/10 flex items-center justify-center shrink-0">
                        {isTelegram ? (
                          <FaTelegramPlane className="w-5 h-5 text-primary" />
                        ) : (
                          <FaTiktok className="w-5 h-5 text-slate-900 dark:text-white" />
                        )}
                      </div>
                      <div>
                        <span className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400 block">
                          {channel.platform}
                        </span>
                        <h3 className="text-2xl font-medium text-slate-900 dark:text-white tracking-tight">
                          {channel.name}
                        </h3>
                      </div>
                    </div>

                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400 px-3 py-1 rounded-full bg-[#EFECE6] dark:bg-slate-950 border border-slate-900/10 dark:border-white/10">
                      {channel.handle}
                    </span>
                  </div>

                  <p className="text-base md:text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                    {channel.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-slate-900/10 dark:border-white/10">
                  <div className="flex flex-wrap gap-2">
                    {channel.topics.map((topic) => (
                      <span
                        key={topic}
                        className="px-2.5 py-1 rounded-md bg-[#EFECE6] dark:bg-slate-950 border border-slate-900/10 dark:border-white/10 text-xs font-mono text-slate-700 dark:text-slate-300"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-sm font-mono font-medium text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                    {channel.cta}
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* Recent Highlights from Traveler Dev */}
        <div>
          <h4 className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-4">
            Recent on Traveler Dev
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {recentVlogPosts.map((post) => (
              <motion.a
                key={post.id}
                href={post.url}
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className="group rounded-2xl bg-white/80 dark:bg-slate-900/60 border border-slate-900/10 dark:border-white/10 hover:border-slate-900/25 dark:hover:border-white/25 p-6 flex flex-col justify-between gap-4 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 mb-2">
                    <span>{post.date}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:text-primary transition-colors" />
                  </div>
                  <h5 className="text-lg font-medium text-slate-900 dark:text-white group-hover:text-primary transition-colors mb-1.5">
                    {post.title}
                  </h5>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Blog

