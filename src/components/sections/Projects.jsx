import React, { useState } from 'react'
import { projects, categories } from '../../data/projects'
import ProjectCard from '../ui/ProjectCard'

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="relative py-28 bg-transparent">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header & Category Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <div>
            <h3 className="text-xs font-mono text-zinc-400 uppercase tracking-widest mb-3">
              Selected Work
            </h3>
            <h2 className="text-4xl md:text-6xl font-medium tracking-tight text-white mb-4">
              Projects<span className="text-primary">.</span>
            </h2>
            <p className="text-lg text-zinc-400 max-w-2xl">
              Full-stack applications and web systems built with React, Next.js, Node.js, Django, and relational databases.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Project categories">
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-white text-zinc-950 font-medium'
                      : 'bg-zinc-900/60 text-zinc-400 border border-white/10 hover:text-white hover:border-white/25'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
