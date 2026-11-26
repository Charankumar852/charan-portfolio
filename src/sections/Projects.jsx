
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Github,
  ExternalLink,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Layers3,
} from 'lucide-react'

import { projects } from '../data/projects'

function ProjectCard({ project, index }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      className="group relative flex flex-col rounded-2xl
        overflow-hidden border border-[var(--border-color)]
        bg-[var(--bg-card)]
        hover:border-indigo-500/60
        hover:-translate-y-2
        transition-all duration-300"
    >

      {/* Project visual */}
      <div className={`h-2 bg-gradient-to-r ${project.accent}`} />

      <div className="p-6 md:p-8 flex flex-col flex-1">

        {/* Project header */}
        <div className="flex items-start justify-between gap-4">

          <div className="w-12 h-12 rounded-xl
            bg-indigo-500/10 text-indigo-500
            flex items-center justify-center">
            <Layers3 size={24} />
          </div>

          <span className="text-xs font-medium
            px-3 py-1.5 rounded-full
            bg-indigo-500/10 text-indigo-500">
            {project.category}
          </span>

        </div>

        {/* Project information */}
        <h3 className="mt-7 text-2xl font-bold
          text-[var(--text-primary)]
          group-hover:text-indigo-500
          transition-colors">
          {project.title}
        </h3>

        <p className="mt-4 text-sm md:text-base leading-relaxed
          text-[var(--text-secondary)]">
          {project.description}
        </p>

        {/* Technology tags */}
        <div className="mt-6">
          <p className="text-xs uppercase tracking-widest
            font-semibold text-[var(--text-secondary)]">
            Technologies
          </p>

          <div className="flex flex-wrap gap-2 mt-3">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-lg
                  text-xs font-medium
                  bg-[var(--bg-primary)]
                  border border-[var(--border-color)]
                  text-[var(--text-secondary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Expandable details */}
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
          className="mt-7 flex items-center gap-2
            text-sm font-semibold text-indigo-500
            hover:gap-3 transition-all"
        >
          {expanded ? 'Hide project details' : 'Explore project details'}

          {expanded
            ? <ChevronUp size={17} />
            : <ChevronDown size={17} />
          }
        </button>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="pt-5">
                <p className="text-xs uppercase tracking-widest
                  font-semibold text-[var(--text-secondary)]">
                  Key Features
                </p>

                <ul className="mt-4 space-y-3">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3
                        text-sm text-[var(--text-secondary)]"
                    >
                      <span className="mt-1 w-2 h-2 rounded-full
                        bg-indigo-500 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Project links */}
        {(project.github || project.demo) && (
          <div className="mt-auto pt-7 flex flex-wrap gap-3">

            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2
                  text-sm font-semibold text-[var(--text-primary)]
                  hover:text-indigo-500 transition-colors"
              >
                <Github size={17} />
                GitHub
              </a>
            )}

            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2
                  text-sm font-semibold text-[var(--text-primary)]
                  hover:text-indigo-500 transition-colors"
              >
                <ExternalLink size={17} />
                Live Demo
              </a>
            )}

          </div>
        )}

      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 md:py-32 px-6 lg:px-10
      bg-[var(--bg-primary)]"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-14"
        >
          <span className="text-sm font-semibold uppercase
            tracking-widest text-indigo-500">
            What I've Built
          </span>

          <h2 className="mt-3 text-4xl md:text-5xl
            font-bold font-['Space_Grotesk']">
            Featured <span className="text-indigo-500">Projects.</span>
          </h2>

          <div className="mt-5 w-20 h-1 rounded-full bg-indigo-500" />

          <p className="mt-6 text-base md:text-lg
            leading-relaxed text-[var(--text-secondary)]">
            A selection of projects where I've applied programming,
            backend development and problem-solving concepts
            to build practical applications.
          </p>
        </motion.div>

        {/* Project cards */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}

        </div>

      </div>
    </section>
  )
}
