import React from 'react'
import { personalInfo } from '../../utils/constants';
import FadeIn from '../animations/FadeIn';
import profilePicture from '../../assets/image.png'

const About = () => {
  return (
    <section id='about' className='relative py-28 bg-transparent'>
      <div className='max-w-7xl mx-auto px-6 sm:px-8 lg:px-12'>
        {/* Header Section */}
        <div className="mb-16">
          <FadeIn delay={0}>
            <h3 className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-3">
              About
            </h3>
            <h2 className='text-4xl md:text-6xl font-medium tracking-tight text-slate-900 mb-6'>
              Background<span className="text-primary">.</span>
            </h2>
            <p className='text-xl md:text-2xl text-slate-600 font-normal leading-relaxed max-w-3xl'>
              I build reliable, full-stack web applications with a focus on clean architecture, maintainable code, and responsive user interfaces.
            </p>
          </FadeIn>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-12 gap-12 lg:items-center'>
          {/* Left: Image Column */}
          <div className='lg:col-span-5'>
            <FadeIn delay={150}>
              <div className="relative rounded-2xl overflow-hidden bg-white border border-slate-900/10 shadow-md">
                <img
                  src={profilePicture}
                  alt={personalInfo.name}
                  className="w-full aspect-[4/5] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/85 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <p className="text-slate-300 font-mono text-xs uppercase tracking-widest mb-1">
                    Based in
                  </p>
                  <h4 className="text-white text-xl font-medium tracking-tight">
                    {personalInfo.location}
                  </h4>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right: Content Column */}
          <div className='lg:col-span-7 space-y-6'>
            <FadeIn delay={250}>
              <div className='space-y-5'>
                {personalInfo.bio.map((paragraph, index) => (
                  <p key={index} className='text-lg text-slate-600 leading-relaxed'>
                    {paragraph}
                  </p>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About