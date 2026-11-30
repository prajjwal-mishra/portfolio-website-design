const companies = [
  {
    name: "Salesforce",
    logo: "/salesforce-logo.svg",
  },
  {
    name: "Together AI",
    logo: "/together-ai-logo.svg",
  },
  {
    name: "UnitedHealth Group",
    logo: "/unitedhealth-group-logo.jpg",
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
    <section className="border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20">
        <div className="space-y-8 sm:space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-3">
              <p className="section-key">trusted by</p>
              <h2 className="display text-4xl sm:text-5xl md:text-6xl text-foreground">Where I&apos;ve Worked</h2>
            </div>
            <p className="data text-[11px] uppercase tracking-[0.2em] text-dim pb-2">enterprise AI · healthcare · consulting</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {companies.map((company) => (
              <div
                key={company.name}
                className="group flex items-center justify-center bg-[#E9EEF8] rounded-lg h-28 sm:h-32 px-6 transition-transform hover:-translate-y-1"
              >
                <img
                  src={company.logo || "/placeholder.svg"}
                  alt={`${company.name} logo`}
                  loading="lazy"
                  className="max-h-14 sm:max-h-16 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
