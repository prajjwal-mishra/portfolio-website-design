"use client"

import { ProjectModal } from "@/components/project-modal"
import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import projectsData from "@/data/projects.json"

type Project = (typeof projectsData.projects)[number]

function MetricRow({ metrics }: { metrics: Project["metrics"] }) {
  return (
    <div className="flex flex-wrap gap-x-8 gap-y-2">
      {metrics.map((metric) => (
        <div key={metric.label} className="flex items-baseline gap-2">
          <span className="data text-base sm:text-lg text-trace">{metric.value}</span>
          <span className="data text-[10px] uppercase tracking-[0.16em] text-dim">{metric.label}</span>
        </div>
      ))}
    </div>
  )
}

function TechTags({ technologies, limit }: { technologies: string[]; limit?: number }) {
  const shown = limit ? technologies.slice(0, limit) : technologies
  const rest = limit ? technologies.length - limit : 0
  return (
    <p className="data text-xs text-dim leading-relaxed">
      {shown.join(" · ")}
      {rest > 0 && <span className="text-dim/60"> · +{rest}</span>}
    </p>
  )
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project)
    setIsModalOpen(true)
  }

  const [featured, ...rest] = projectsData.projects

  return (
    <>
      <section id="projects" className="border-t border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-20 sm:py-28">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="space-y-12 sm:space-y-14"
          >
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-3">
                <p className="section-key">shipped systems</p>
                <h2 className="display text-5xl sm:text-6xl md:text-7xl text-foreground">Featured Projects</h2>
              </div>
              <p className="text-sm text-dim max-w-xs pb-2">
                Production-grade systems and ML applications built end-to-end
              </p>
            </div>

            {/* Featured: full width */}
            <button
              onClick={() => handleProjectClick(featured)}
              className="group w-full text-left border border-line rounded-lg bg-panel/50 hover:border-signal/50 transition-colors overflow-hidden"
            >
              <div className="border-b border-line px-5 sm:px-8 py-3 flex items-center justify-between gap-4">
                <span className="data text-[10px] uppercase tracking-[0.24em] text-signal">featured / {featured.id}</span>
                <ArrowUpRight className="h-4 w-4 text-dim group-hover:text-signal transition-colors shrink-0" />
              </div>
              <div className="px-5 sm:px-8 py-7 grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 space-y-3">
                  <h3 className="display text-3xl sm:text-4xl text-foreground group-hover:text-signal transition-colors">
                    {featured.name}
                  </h3>
                  <p className="text-sm sm:text-base text-dim leading-relaxed">{featured.tagline}</p>
                  <p className="text-sm text-dim/90 leading-relaxed max-w-2xl">{featured.description}</p>
                </div>
                <div className="lg:col-span-5 flex flex-col justify-between gap-5">
                  <MetricRow metrics={featured.metrics} />
                  <TechTags technologies={featured.technologies} />
                </div>
              </div>
            </button>

            {/* Rest: two-column service panels */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {rest.map((project) => (
                <button
                  key={project.id}
                  onClick={() => handleProjectClick(project)}
                  className="group text-left border border-line rounded-lg bg-panel/30 hover:bg-panel/60 hover:border-signal/40 border-l-2 border-l-line hover:border-l-signal transition-colors flex flex-col"
                >
                  <div className="px-5 sm:px-6 pt-5 flex items-start justify-between gap-3">
                    <h3 className="display text-2xl text-foreground group-hover:text-signal transition-colors">
                      {project.name}
                    </h3>
                    <ArrowUpRight className="h-4 w-4 text-dim group-hover:text-signal transition-colors shrink-0 mt-1.5" />
                  </div>
                  <div className="px-5 sm:px-6 py-4 space-y-4 flex-1 flex flex-col">
                    <p className="text-sm text-dim leading-relaxed">{project.tagline}</p>
                    <div className="mt-auto space-y-3 pt-2">
                      <MetricRow metrics={project.metrics} />
                      <TechTags technologies={project.technologies} limit={5} />
                    </div>
                  </div>
                  <div className="border-t border-line px-5 sm:px-6 py-2.5">
                    <span className="data text-[10px] uppercase tracking-[0.22em] text-dim group-hover:text-signal transition-colors">
                      View Details
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <ProjectModal project={selectedProject} isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}
