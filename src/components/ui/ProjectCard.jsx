import React from 'react'
import { ExternalLink } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'

const ProjectCard = ({ project }) => {
  const { title, description, image, category, technologies, demoUrl, githubUrl } = project;

  return (
    <article className="group flex flex-col rounded-2xl bg-zinc-900/50 border border-white/10 hover:border-white/25 overflow-hidden transition-colors duration-200">
      {/* Preview Image */}
      <div className="relative aspect-[16/10] bg-zinc-950 overflow-hidden border-b border-white/10">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
        />
      </div>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-widest text-primary block mb-1.5">
              {category}
            </span>
            <h3 className="text-xl font-medium text-white tracking-tight">
              {title}
            </h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${title} GitHub repository`}
                className="p-2 rounded-lg bg-zinc-950 border border-white/10 text-zinc-300 hover:text-white hover:border-white/25 transition-colors"
              >
                <FaGithub className="w-4 h-4" />
              </a>
            )}
            {demoUrl && (
              <a
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${title} live demo`}
                className="p-2 rounded-lg bg-zinc-950 border border-white/10 text-zinc-300 hover:text-white hover:border-white/25 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        <p className="text-sm text-zinc-400 leading-relaxed mb-6 flex-1">
          {description}
        </p>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-md bg-zinc-950 border border-white/10 text-xs font-mono text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
