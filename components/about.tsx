"use client"

import { motion } from "framer-motion"
import { GraduationCap, Briefcase, Code2 } from "lucide-react"

const timeline = [
  {
    icon: GraduationCap,
    title: "MS in Computer Science",
    subtitle: "University at Buffalo",
    period: "2024 - 2025",
    description: "AI/ML specialization with focus on multimodal systems",
  },
  {
    icon: Briefcase,
    title: "6+ Years Industry",
    subtitle: "UnitedHealth · Deloitte · KPMG",
    period: "2020 - 2024",
    description: "Backend, Platform, and Data Engineering",
  },
  {
    icon: Code2,
    title: "AI Engineering",
    subtitle: "University at Buffalo",
    period: "2024 - Present",
    description: "Multi-agent LLM systems, RAG pipelines, and evaluation tooling",
  },
]

export function About() {
  return (
    <section id="about" className="px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-12 sm:space-y-16"
        >
          <div className="space-y-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-balance">About Me</h2>
            <div className="h-1 w-20 bg-gradient-to-r from-accent to-accent/50 rounded-full" />
          </div>

          <div className="space-y-6 max-w-4xl">
            <p className="text-base sm:text-lg leading-relaxed text-foreground text-pretty">
              AI Engineer with 6+ years of experience bridging research prototypes and resilient enterprise
              infrastructure across healthcare, consulting, and academia. Currently building multi-agent LLM systems at
              the University at Buffalo, where I completed an MS in Computer Science (AI/ML).
            </p>
            <p className="text-base sm:text-lg leading-relaxed text-foreground text-pretty">
              At UnitedHealth Group, I architected event-driven microservices and Kafka streaming pipelines processing
              2M+ daily events, built centralized ELK-based observability that cut MTTD by 40%, and delivered
              HIPAA-compliant services with 35% lower P95 latency while sustaining 99.9% uptime across three
              consecutive clean audits.
            </p>
            <p className="text-base sm:text-lg leading-relaxed text-foreground text-pretty">
              Today I own the full LLM lifecycle: LangGraph multi-agent orchestration, RAG with FAISS and pgvector,
              LoRA/PEFT fine-tuning on Vertex AI, and automated evaluation with golden sets and LLM-as-judge graders.
              Reliability, measurable outcomes, and clean handoffs are the through-line.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 pt-8">
            {timeline.map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative group"
                >
                  <div className="h-full p-5 sm:p-6 rounded-xl border border-border bg-card hover:border-accent/50 hover:shadow-lg transition-all duration-300">
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="p-2.5 sm:p-3 rounded-lg bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-300 flex-shrink-0">
                        <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                      </div>
                      <div className="flex-1 space-y-2">
                        <h3 className="font-bold text-sm sm:text-base text-foreground">{item.title}</h3>
                        <p className="text-xs sm:text-sm text-muted-foreground font-medium">{item.subtitle}</p>
                        <p className="text-xs text-muted-foreground font-mono">{item.period}</p>
                        <p className="text-xs sm:text-sm text-muted-foreground pt-1 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
