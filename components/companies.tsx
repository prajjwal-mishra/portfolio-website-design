"use client"

import { motion } from "framer-motion"

const companies = [
  {
    name: "UnitedHealth Group",
    logo: "/unitedhealth-group-logo.jpg",
  },
  {
    name: "Optum",
    logo: "/optum-logo.jpg",
  },
  {
    name: "Deloitte",
    logo: "/deloitte-logo.png",
  },
  {
    name: "KPMG",
    logo: "/kpmg-logo.png",
  },
]

export function Companies() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20 border-y border-border/40 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-8 sm:space-y-12"
        >
          <div className="text-center space-y-3">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Where I&apos;ve Worked</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12 items-center justify-items-center">
            {companies.map((company) => (
              <div key={company.name} className="w-40 h-20 sm:w-48 sm:h-24 flex items-center justify-center">
                <img
                  src={company.logo || "/placeholder.svg"}
                  alt={`${company.name} logo`}
                  loading="lazy"
                  className="max-w-full max-h-full object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
