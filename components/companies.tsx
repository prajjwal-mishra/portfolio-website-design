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
    <section className="border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10">
        <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10">
          <span className="section-key shrink-0">Where I&apos;ve Worked</span>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            {companies.map((company) => (
              <div
                key={company.name}
                className="flex items-center justify-center bg-[#E9EEF8] rounded-md px-4 h-12 opacity-80 hover:opacity-100 transition-opacity"
              >
                <img
                  src={company.logo || "/placeholder.svg"}
                  alt={`${company.name} logo`}
                  loading="lazy"
                  className="h-6 sm:h-7 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
