"use client"

import { motion } from "framer-motion"

const skillCategories = [
  {
    category: "AI Engineering & GenAI",
    description: "Agentic systems, retrieval, fine-tuning, and evaluation",
    skills: [
      "LangGraph",
      "LangChain",
      "MCP",
      "RAG",
      "FAISS / pgvector",
      "LoRA/PEFT Fine-tuning",
      "LLM Evaluation",
      "Vertex AI",
      "Multi-Agent Systems",
      "Prompt Engineering",
      "Guardrails",
    ],
  },
  {
    category: "Languages",
    description: "Core programming languages and scripting",
    skills: ["Python", "Java", "C++", "C#", "JavaScript", "TypeScript", "SQL", "Bash"],
  },
  {
    category: "Frontend Development",
    description: "Modern web applications and responsive UI",
    skills: ["React", "Angular", "Next.js", "HTML5/CSS3", "Responsive UI", "JavaScript (ES6+)"],
  },
  {
    category: "Backend Development",
    description: "Scalable APIs and microservices architecture",
    skills: ["REST APIs", "Node.js", "Spring Boot", "Flask", "FastAPI", "Microservices"],
  },
  {
    category: "Databases",
    description: "SQL, NoSQL, and distributed data stores",
    skills: ["MySQL", "PostgreSQL", "MongoDB", "Snowflake", "Elasticsearch", "Redis", "Cassandra", "Hive"],
  },
  {
    category: "Data Engineering",
    description: "Real-time streaming and batch processing pipelines",
    skills: [
      "Apache Spark",
      "PySpark",
      "Kafka",
      "Debezium CDC",
      "Apache Iceberg",
      "dbt",
      "Airflow",
      "ELK Stack",
      "ETL/ELT",
      "Data Modeling",
    ],
  },
  {
    category: "Cloud & DevOps",
    description: "Cloud-native infrastructure and CI/CD automation",
    skills: ["AWS", "Kubernetes", "Docker", "Jenkins", "Git", "Terraform", "Prometheus", "Grafana", "Linux"],
  },
  {
    category: "Machine Learning",
    description: "Deep learning, NLP, and classical ML",
    skills: ["PyTorch", "TensorFlow", "scikit-learn", "Transformers", "NLP", "Anomaly Detection"],
  },
  {
    category: "Concepts & Methodologies",
    description: "Software engineering principles and practices",
    skills: ["OOP", "Agile/Scrum", "Distributed Systems", "Data Structures", "Design Patterns", "SDLC"],
  },
]

export function Skills() {
  return (
    <section id="skills" className="border-t border-line">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-20 sm:py-28">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="space-y-12"
        >
          <div className="space-y-3">
            <p className="section-key">registry</p>
            <h2 className="display text-5xl sm:text-6xl md:text-7xl text-foreground">Technical Skills</h2>
            <p className="text-base sm:text-lg text-dim max-w-2xl pt-1">
              Full-stack expertise across backend systems, cloud infrastructure, data engineering, and AI/ML
            </p>
          </div>

          {/* Definition list: key left, values right */}
          <dl className="border-t border-line">
            {skillCategories.map((category) => (
              <div
                key={category.category}
                className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 border-b border-line py-6"
              >
                <dt className="md:col-span-4">
                  <h3 className="display text-xl sm:text-2xl text-foreground">{category.category}</h3>
                  <p className="text-xs text-dim/80 mt-1 leading-relaxed">{category.description}</p>
                </dt>
                <dd className="md:col-span-8 flex flex-wrap items-start gap-x-2 gap-y-2 pt-1">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="data text-xs text-foreground/90 bg-panel border border-line rounded px-2.5 py-1 hover:border-signal/50 hover:text-signal transition-colors cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  )
}
