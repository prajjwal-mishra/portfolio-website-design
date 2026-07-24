"use client"

import { motion } from "framer-motion"

const timeline = [
  {
    title: "MS in Computer Science",
    subtitle: "University at Buffalo",
    period: "2024 - 2025",
    description: "AI/ML specialization with focus on multimodal systems",
  },
  {
    title: "6+ Years Industry",
    subtitle: "UnitedHealth · Deloitte · KPMG",
    period: "2020 - 2024",
    description: "Backend, Platform, and Data Engineering",
  },
  {
    title: "AI Engineering",
    subtitle: "University at Buffalo",
    period: "2024 - Present",
    description: "Multi-agent LLM systems, RAG pipelines, and evaluation tooling",
  },
]

export function About() {
  return (
    <section id="about" className="relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-20 sm:py-28">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10"
        >
          {/* Sticky side label */}
          <div className="lg:col-span-3">
            <div className="lg:sticky lg:top-28 space-y-3">
              <p className="section-key">profile</p>
              <h2 className="display text-4xl sm:text-5xl text-foreground">About</h2>
            </div>
          </div>

          {/* Narrow editorial column */}
          <div className="lg:col-span-6 space-y-6 max-w-[62ch]">
            <p className="text-base sm:text-lg leading-[1.75] text-foreground text-pretty">
              AI Engineer with 6+ years of experience bridging research prototypes and resilient enterprise
              infrastructure across healthcare, consulting, and academia. Currently building multi-agent LLM systems at
              the University at Buffalo, where I completed an MS in Computer Science (AI/ML).
            </p>
            <p className="text-base sm:text-lg leading-[1.75] text-dim text-pretty">
              At UnitedHealth Group, I architected event-driven microservices and Kafka streaming pipelines processing
              2M+ daily events, built centralized ELK-based observability that cut MTTD by 40%, and delivered
              HIPAA-compliant services with 35% lower P95 latency while sustaining 99.9% uptime across three
              consecutive clean audits.
            </p>
            <p className="text-base sm:text-lg leading-[1.75] text-dim text-pretty">
              Today I own the full LLM lifecycle: LangGraph multi-agent orchestration, RAG with FAISS and pgvector,
              LoRA/PEFT fine-tuning on Vertex AI, and automated evaluation with golden sets and LLM-as-judge graders.
              Reliability, measurable outcomes, and clean handoffs are the through-line.
            </p>
          </div>

          {/* Ledger */}
          <div className="lg:col-span-3">
            <ul className="border-t border-line">
              {timeline.map((item) => (
                <li key={item.title} className="border-b border-line py-5 space-y-1.5">
                  <p className="data text-[10px] uppercase tracking-[0.24em] text-trace">{item.period}</p>
                  <h3 className="display text-xl text-foreground">{item.title}</h3>
                  <p className="text-sm text-dim">{item.subtitle}</p>
                  <p className="text-xs text-dim/80 leading-relaxed">{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
