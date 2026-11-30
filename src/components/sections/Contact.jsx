import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { personalInfo, socialLinks } from '../../utils/constants'

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');

  const contactSocials = socialLinks.filter(
    (item) => item.name === 'LinkedIn' || item.name === 'GitHub' || item.name === 'Telegram'
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setStatus('submitting');
    const subject = encodeURIComponent(`Portfolio inquiry from ${formState.name}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;

    setStatus('success');
    setFormState({ name: '', email: '', message: '' });
    setTimeout(() => setStatus('idle'), 3000);
  };

  return (
    <section id="contact" className="py-32 px-6 relative bg-transparent">
      <div className="container mx-auto">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="text-5xl md:text-7xl font-medium tracking-tight text-slate-900 dark:text-white mb-12 font-display text-center lg:text-left leading-none"
          >
            Get in <span className="text-primary">Touch.</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="bg-white/90 dark:bg-slate-900/75 border border-slate-900/10 dark:border-white/10 shadow-sm rounded-3xl p-8 md:p-16 relative overflow-hidden"
          >
            <div className="flex flex-col lg:flex-row gap-16">
              {/* Left: Contact Info */}
              <div className="flex-1">
                <p className="text-slate-600 dark:text-slate-300 text-xl md:text-2xl font-normal mb-10 leading-relaxed font-sans">
                  Available for full-stack roles, freelance engineering work, and technical collaborations.
                </p>

                <div className="space-y-8">
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="group flex items-center gap-6"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-[#EFECE6] dark:bg-slate-950 border border-slate-900/10 dark:border-white/10 flex items-center justify-center group-hover:border-slate-900/25 dark:group-hover:border-white/25 transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-700 dark:text-slate-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1">Email</div>
                      <div className="text-slate-900 dark:text-white text-lg font-medium font-sans group-hover:text-primary transition-colors">
                        {personalInfo.email}
                      </div>
                    </div>
                  </a>

                  <div className="flex items-center gap-6">
                    <div className="w-14 h-14 rounded-2xl bg-[#EFECE6] dark:bg-slate-950 border border-slate-900/10 dark:border-white/10 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-700 dark:text-slate-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1">Location</div>
                      <div className="text-slate-900 dark:text-white text-lg font-medium font-sans">{personalInfo.location}</div>
                    </div>
                  </div>
                </div>

                <div className="mt-12 flex flex-wrap gap-4">
                  {contactSocials.map(platform => (
                    <a
                      key={platform.name}
                      href={platform.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 rounded-xl bg-[#EFECE6] dark:bg-slate-950 border border-slate-900/10 dark:border-white/10 hover:border-slate-900/25 dark:hover:border-white/25 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white text-xs font-mono uppercase tracking-widest transition-colors inline-block"
                    >
                      {platform.name}
                    </a>
                  ))}
                </div>
              </div>

              {/* Right: Contact Form */}
              <div className="flex-1 w-full relative">
                {status === 'success' && (
                  <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-600/30 text-emerald-700 dark:text-emerald-300 text-sm">
                    Opening your email client to send your message to {personalInfo.email}.
                  </div>
                )}
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="contact-name" className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-widest block">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={e => setFormState({ ...formState, name: e.target.value })}
                        className="w-full px-5 py-4 bg-[#EFECE6] dark:bg-slate-950 border border-slate-900/15 dark:border-white/10 rounded-xl text-slate-900 dark:text-white font-sans focus:outline-none focus:border-slate-900/40 dark:focus:border-white/30 transition-colors placeholder:text-slate-400 dark:placeholder:text-slate-600"
                        placeholder="Your name"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="contact-email" className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-widest block">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={e => setFormState({ ...formState, email: e.target.value })}
                        className="w-full px-5 py-4 bg-[#EFECE6] dark:bg-slate-950 border border-slate-900/15 dark:border-white/10 rounded-xl text-slate-900 dark:text-white font-sans focus:outline-none focus:border-slate-900/40 dark:focus:border-white/30 transition-colors placeholder:text-slate-400 dark:placeholder:text-slate-600"
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="contact-message" className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-widest block">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows="5"
                      required
                      value={formState.message}
                      onChange={e => setFormState({ ...formState, message: e.target.value })}
                      className="w-full px-5 py-4 bg-[#EFECE6] dark:bg-slate-950 border border-slate-900/15 dark:border-white/10 rounded-xl text-slate-900 dark:text-white font-sans focus:outline-none focus:border-slate-900/40 dark:focus:border-white/30 transition-colors resize-none placeholder:text-slate-400 dark:placeholder:text-slate-600"
                      placeholder="Tell me about your project or role..."
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className={`w-full py-4 bg-[#0F172A] dark:bg-white text-white dark:text-slate-950 font-mono text-xs font-semibold tracking-widest uppercase rounded-xl transition-colors flex items-center justify-center shadow-sm ${status === 'submitting' ? 'opacity-70 cursor-not-allowed' : 'hover:bg-slate-800 dark:hover:bg-slate-200 cursor-pointer'}`}
                  >
                    {status === 'submitting' ? 'Preparing...' : 'Send Message'}
                  </button>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact