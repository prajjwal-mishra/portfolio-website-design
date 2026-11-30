"use client"

import { motion } from "framer-motion"

const experiences = [
  {
    role: "Senior Forward Deployed Engineer",
    company: "Salesforce",
    type: "Forward Deployed Engineering",
    description: [] as string[],
    highlight: "",
  },
  {
    role: "Inference Engineer",
    company: "Together AI",
    type: "AI Inference Engineering",
    description: [
      "Provided on-call support for Together AI's inference platform (serverless and dedicated endpoints), triaging production alerts and customer-reported issues across multiple GPU clusters.",
      "Investigated latency, error and capacity issues end to end using Prometheus, Grafana, Loki and Kubernetes, and escalated root causes to engineering with clear, evidence-backed reports.",
      "Created separate model deployment configs for each enterprise customer (replica counts, autoscaling, placement) through infra PRs, including zero-downtime moves of dedicated endpoints between nodes and clusters.",
      "Fine-tuned customer-specific models on Together AI's fine-tuning platform to meet individual enterprise requirements.",
      "Handled enterprise customer communication in shared Slack channels and support tickets, writing concise, accurate incident updates and follow-ups.",
      "Built an AI-assisted troubleshooting workflow with Claude Code (subagents, persistent memory, tool integrations) that sped up investigations with a strict verify-before-sending process, and trained the team to run it.",
      "Supported billing, refund and account cases, coordinating with finance, sales and engineering on resolutions.",
    ],
    highlight: "GPU Inference · Kubernetes · Prometheus · Grafana · Loki · Claude Code",
  },
  {
    role: "AI Engineer",
    company: "University at Buffalo",
    type: "AI/GenAI Engineering",
    description: [
      "Built and maintain a conversational AI research assistant used by 8 faculty and 25+ graduate researchers, cutting time-to-first-relevant-source from tens of minutes to under 2 minutes per query.",
      "Re-architected single-prompt reasoning into a LangGraph multi-agent system (planner, retriever, critic) with A2A handoffs and shared MCP context, cutting redundant LLM calls per query by 40%.",
      "Engineered the end-to-end training lifecycle for a query-planning LLM using LoRA/PEFT on Vertex AI, reducing routing failures by 50% and cutting end-to-end query latency by 25%.",
      "Built a custom LLM evaluation toolkit (NDCG, MRR, LLM-as-judge graders) over a 120-question golden set, with MLflow prompt versioning and Langfuse/OpenTelemetry tracing.",
      "Co-developed AutoRSR, an ML inference pipeline with production-grade logging and telemetry, reducing evaluation time by 60% and increasing clinical screening throughput.",
    ],
    highlight: "LangGraph · RAG · LoRA/PEFT · Vertex AI · Python",
  },
  {
    role: "Software Engineer",
    company: "UnitedHealth Group",
    type: "Backend & Data Engineering",
    description: [
      "Architected and engineered cloud-native backend and RESTful microservices in Java, Spring Boot, and Python, contributing to the modernization of 15+ legacy healthcare systems into a scalable microservices platform serving 200K+ members.",
      "Led on-premises database to AWS Kafka migration, designing secure ingestion pipelines to stream transactional and reference data into cloud-native services, improving data freshness, scalability, and system reliability.",
      "Optimized high-throughput backend services by tuning thread pools, connection pooling, Redis caching, and database queries, reducing P95 API latency by 35% while sustaining 3.5K requests per second at peak load.",
      "Built centralized observability and monitoring using ELK Stack, Splunk, Grafana, and Snowflake, ingesting over two million daily events, improving MTTD by 40% and enabling real-time alerting for 99.9% SLA compliance.",
      "Delivered HIPAA-compliant features including provider search with Elasticsearch achieving sub-200ms P99 latency on over 500K records, secure APIs, and PostgreSQL with row-level security, partnering closely with security and compliance teams.",
      "Owned production reliability through CI/CD automation using Jenkins and GitHub and on-call rotations, maintaining 99.9% uptime and under two-hour MTTR; recognized with a Bravo Award for Kafka migration contributions.",
    ],
    highlight: "Java · Spring Boot · Python · AWS · Kafka · ELK Stack",
  },
  {
    role: "Software Engineer",
    company: "Deloitte",
    type: "Full-Stack Development",
    description: [
      "Developed enterprise full-stack applications using Java, Spring Boot, Angular, and Next.js with a focus on performance, security, and maintainability.",
      "Designed role-based backend APIs using NestJS and PostgreSQL, aligning implementations with internal privacy and compliance requirements.",
      "Created Prometheus-based monitoring and alerting pipelines and integrated automated incident workflows with ServiceNow, improving system visibility, on-call response, and operational readiness.",
      "Participated in agile ceremonies, authored low-level design documentation, and conducted peer code reviews to ensure adherence to engineering standards.",
    ],
    highlight: "Java · Spring Boot · Angular · Next.js · NestJS",
  },
  {
    role: "Software Engineer",
    company: "KPMG",
    type: "Full-Stack Development",
    description: [
      "Built a secure internal risk assessment and vendor compliance platform using Python, Flask, React, and MongoDB.",
      "Automated CI/CD pipelines via Azure DevOps, reducing deployment latency through parallel execution and build caching.",
      "Developed secure REST APIs and optimized database operations to handle increased load while preserving auditability.",
      "Automated compliance workflows, reducing manual auditing time by 70% and improving assessment throughput.",
    ],
    highlight: "Python · Flask · React · MongoDB · Azure DevOps",
  },
]

const education = [
  {
    degree: "MS in Computer Science and Engineering (AI/ML)",
    school: "University at Buffalo",
    location: "Buffalo, NY",
  },
  {
    degree: "B.Tech, Electronics and Computer Engineering",
    school: "VIT University",
    location: "Vellore, India",
  },
]

const awards = [
  { title: "AWS Certified Cloud Practitioner", organization: "Amazon Web Services" },
  { title: "Associate Cloud Engineer", organization: "Google Cloud" },
  { title: "Top 10%, PICOCTF Cybersecurity Competition", organization: "Carnegie Mellon University" },
  { title: "Data Structures and Algorithms, Top Scorer", organization: "NPTEL" },
]

export function Experience() {
  return (
    <section id="experience" className="border-t border-line bg-panel/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-20 sm:py-28">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="space-y-14 sm:space-y-16"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-3">
              <p className="section-key">runtime log</p>
              <h2 className="display text-5xl sm:text-6xl md:text-7xl text-foreground">Experience</h2>
            </div>
          </div>

          {/* Log entries: mono type gutter, no cards */}
          <div className="space-y-0">
            {experiences.map((exp) => (
              <article
                key={`${exp.company}-${exp.role}`}
                className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 border-t border-line py-10 first:border-t-0 first:pt-0"
              >
                <div className="md:col-span-3 space-y-2">
                  <p className="data text-[10px] uppercase tracking-[0.22em] text-dim">{exp.type}</p>
                </div>

                <div className="md:col-span-9 space-y-4">
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <h3 className="display text-2xl sm:text-3xl text-foreground group-hover:text-signal transition-colors">
                      {exp.role}
                    </h3>
                    <span className="data text-sm text-dim">@ {exp.company}</span>
                  </div>

                  {exp.description.length > 0 && (
                  <ul className="space-y-2.5 max-w-3xl">
                    {exp.description.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex gap-3 text-sm sm:text-[15px] leading-relaxed text-dim">
                        <span className="text-signal/70 select-none mt-[3px]" aria-hidden="true">
                          ▸
                        </span>
                        <span className="text-pretty">{item}</span>
                      </li>
                    ))}
                  </ul>
                  )}

                  {exp.highlight && <p className="data text-xs text-trace/90 tracking-wide pt-1">{exp.highlight}</p>}
                </div>
              </article>
            ))}
          </div>

          {/* Education + certs: two-column footer of the log */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 border-t border-line pt-12">
            <div className="space-y-6">
              <p className="section-key">education</p>
              <ul className="space-y-6">
                {education.map((edu) => (
                  <li key={edu.degree} className="space-y-1">
                    <h3 className="display text-xl sm:text-2xl text-foreground">{edu.school}</h3>
                    <p className="text-sm text-dim">{edu.degree}</p>
                    <p className="data text-[11px] uppercase tracking-[0.18em] text-dim/70">{edu.location}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
              <p className="section-key">Awards &amp; Certifications</p>
              <ul className="space-y-4">
                {awards.map((award) => (
                  <li key={award.title} className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
                    <div>
                      <h3 className="text-sm font-medium text-foreground">{award.title}</h3>
                      <p className="text-xs text-dim mt-0.5">{award.organization}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
