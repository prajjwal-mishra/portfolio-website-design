"use client"

import { ArrowRight, Github, Linkedin, Mail, Download } from "lucide-react"
import { motion } from "framer-motion"
import { PipelineSchematic } from "@/components/pipeline-schematic"

const stats = [
  { value: "6+", label: "Years Experience" },
  { value: "2M+", label: "Daily Events Processed" },
  { value: "35%", label: "P95 Latency ↓" },
]

export function Hero() {
  return (
    <section id="hero" className="relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-24 sm:pt-32 pb-16 sm:pb-24">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center"
        >
          {/* Left: identity */}
          <div className="lg:col-span-7 space-y-7">
            <p className="section-key">Prajjwal Mishra / portfolio</p>

            <h1 className="display text-[17vw] sm:text-7xl md:text-8xl lg:text-[6.5rem] text-foreground">
              Prajjwal
              <br />
              <span className="text-signal">Mishra</span>
            </h1>

            <p className="data text-sm sm:text-base text-trace tracking-wide">
              Forward Deployed Engineer · AI &amp; Inference · Backend &amp; Data · Cloud
            </p>

            <div className="space-y-4 max-w-xl">
              <p className="text-base sm:text-lg leading-relaxed text-foreground/90 text-pretty">
                6+ years building production AI and data systems across healthcare, consulting, and research: LLM-powered
                applications, real-time pipelines, distributed backends, and cloud-native infrastructure.
              </p>
              <p className="text-base sm:text-lg leading-relaxed text-dim text-pretty">
                I own the full LLM lifecycle: multi-agent orchestration, RAG, fine-tuning, and automated evaluation,
                shipped on infrastructure that survives real-world traffic.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 bg-signal text-[#1A1205] font-semibold text-sm px-5 py-3 rounded-md hover:brightness-110 transition"
              >
                View Projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="/Resume.pdf"
                download
                className="inline-flex items-center gap-2 border border-line text-foreground text-sm font-medium px-5 py-3 rounded-md hover:border-signal/60 hover:text-signal transition"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-sm font-medium px-4 py-3 text-dim hover:text-signal transition"
              >
                Contact
              </a>
            </div>

            <div className="flex items-center gap-5 pt-2 text-dim">
              <span className="data text-xs tracking-widest uppercase">Connect</span>
              <a
                href="https://github.com/prajjwal-mishra"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="hover:text-signal transition-colors"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/prajjwal-mishra-2a9528152/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover:text-signal transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="mailto:prajjwal.mishra5428@gmail.com"
                aria-label="Email"
                className="hover:text-signal transition-colors"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Right: signature schematic */}
          <div className="lg:col-span-5 hidden sm:block">
            <div className="border border-line rounded-lg bg-panel/60 p-5">
              <PipelineSchematic />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Telemetry strip: full bleed */}
      <div className="border-y border-line bg-panel/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-4 flex flex-wrap items-center gap-x-10 gap-y-3">
          {stats.map((s) => (
            <div key={s.label} className="flex items-baseline gap-3">
              <span className="data text-xl sm:text-2xl text-trace">{s.value}</span>
              <span className="data text-[11px] uppercase tracking-[0.18em] text-dim">{s.label}</span>
            </div>
          ))}
          <div className="flex items-center gap-2">
            <span className="data text-[11px] uppercase tracking-[0.18em] text-signal border border-signal/40 rounded px-2.5 py-1">
              AWS + GCP Certified
            </span>
          </div>
          <div className="ml-auto hidden md:flex items-baseline gap-3">
            <span className="data text-[11px] uppercase tracking-[0.18em] text-dim">New York, US</span>
          </div>
        </div>
      </div>
    </section>
  )
}
