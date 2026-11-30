import React from 'react'
import { skillGroups } from '../../data/skills'

const Skills = () => {
  return (
    <section id="skills" className="relative py-28 bg-transparent">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="mb-14">
          <h3 className="text-xs font-mono text-zinc-400 uppercase tracking-widest mb-3">
            Technical Stack
          </h3>
          <h2 className="text-4xl md:text-6xl font-medium tracking-tight text-white mb-4">
            Skills<span className="text-primary">.</span>
          </h2>
          <p className="text-lg text-zinc-400 max-w-2xl">
            Core technologies and tools I use to build, test, and ship full-stack web applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl bg-zinc-900/50 border border-white/10 p-6 md:p-8"
            >
              <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-400 mb-5">
                {group.title}
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {group.items.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <span
                      key={skill.name}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-zinc-950 border border-white/10 text-sm text-zinc-200 hover:border-white/25 transition-colors"
                    >
                      <Icon className="w-4 h-4 text-zinc-400 shrink-0" />
                      {skill.name}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
