"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Github, ExternalLink, X } from "lucide-react"

interface Project {
  id: string
  name: string
  tagline: string
  description: string
  problem: string
  solution: string
  technologies: string[]
  metrics: { value: string; label: string }[]
  impact: string
  architecture: string
  lessons: string
  githubUrl?: string
  liveUrl?: string
}

interface ProjectModalProps {
  project: Project | null
  isOpen: boolean
  onClose: () => void
}

function SectionKey({ children }: { children: React.ReactNode }) {
  return <h3 className="section-key">{children}</h3>
}

export function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  if (!project) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        showCloseButton={false}
        className="max-w-4xl w-[96vw] max-h-[90vh] p-0 gap-0 flex flex-col bg-console border-line"
      >
        <DialogHeader className="px-6 sm:px-8 pt-6 pb-5 border-b border-line flex-shrink-0 relative space-y-2">
          <p className="data text-[10px] uppercase tracking-[0.24em] text-signal">{project.id}</p>
          <DialogTitle className="display text-3xl sm:text-4xl text-foreground pr-10">{project.name}</DialogTitle>
          <p className="text-sm text-dim leading-relaxed">{project.tagline}</p>
          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="absolute right-4 top-4 p-2 rounded-md text-dim hover:text-signal hover:bg-panel transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </DialogHeader>

        <ScrollArea className="flex-1 overflow-y-auto">
          <div className="px-6 sm:px-8 py-7 space-y-8">
            {/* Metrics: telemetry row */}
            <div className="border-y border-line py-4 flex flex-wrap gap-x-10 gap-y-3">
              {project.metrics.map((metric, index) => (
                <div key={index} className="flex items-baseline gap-2.5">
                  <span className="data text-lg sm:text-xl text-trace">{metric.value}</span>
                  <span className="data text-[10px] uppercase tracking-[0.16em] text-dim">{metric.label}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <SectionKey>Problem</SectionKey>
                <p className="text-sm leading-relaxed text-foreground/90">{project.problem}</p>
              </div>
              <div className="space-y-2">
                <SectionKey>Solution</SectionKey>
                <p className="text-sm leading-relaxed text-foreground/90">{project.solution}</p>
              </div>
            </div>

            <div className="space-y-2">
              <SectionKey>Architecture</SectionKey>
              <div className="p-4 rounded-md bg-panel border-l-2 border-l-trace border border-line">
                <p className="data text-xs leading-relaxed text-trace/90 break-words">{project.architecture}</p>
              </div>
            </div>

            <div className="space-y-2">
              <SectionKey>Impact</SectionKey>
              <p className="text-sm leading-relaxed text-foreground/90">{project.impact}</p>
            </div>

            <div className="space-y-2">
              <SectionKey>Lessons Learned</SectionKey>
              <p className="text-sm leading-relaxed text-foreground/90">{project.lessons}</p>
            </div>

            <div className="space-y-3">
              <SectionKey>Technologies</SectionKey>
              <p className="data text-xs text-dim leading-loose">{project.technologies.join(" · ")}</p>
            </div>

            {(project.githubUrl || project.liveUrl) && (
              <div className="flex flex-col sm:flex-row gap-3 pt-5 border-t border-line">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 border border-line rounded-md px-4 py-2.5 text-sm text-foreground hover:border-signal/60 hover:text-signal transition"
                  >
                    <Github className="h-4 w-4" />
                    View on GitHub
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 bg-signal text-[#1A1205] font-semibold rounded-md px-4 py-2.5 text-sm hover:brightness-110 transition"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                )}
              </div>
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
