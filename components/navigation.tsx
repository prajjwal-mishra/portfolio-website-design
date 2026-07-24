"use client"

import { useState, useEffect } from "react"
import { Menu, X, Download } from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
]

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("hero")

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)

      const sections = ["hero", ...navItems.map((item) => item.href.slice(1))]
      const currentSection = sections.find((section) => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 100 && rect.bottom >= 100
        }
        return false
      })

      if (currentSection) {
        setActiveSection(currentSection)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false)
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
          isScrolled ? "bg-console/90 backdrop-blur-md border-line" : "bg-transparent border-transparent",
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => handleNavClick("#hero")}
              className="display text-xl text-foreground hover:text-signal transition-colors"
              aria-label="Back to top"
            >
              PM<span className="text-signal">.</span>
            </button>

            {/* Desktop */}
            <div className="hidden md:flex items-center gap-6">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={cn(
                    "data text-[11px] uppercase tracking-[0.22em] py-2 transition-colors",
                    activeSection === item.href.slice(1)
                      ? "text-signal"
                      : "text-dim hover:text-foreground",
                  )}
                >
                  {item.label}
                </button>
              ))}
              <a
                href="/Resume.pdf"
                download
                className="inline-flex items-center gap-2 data text-[11px] uppercase tracking-[0.22em] border border-line px-3.5 py-2 rounded-md text-foreground hover:border-signal/60 hover:text-signal transition"
              >
                <Download className="h-3.5 w-3.5" />
                Resume
              </a>
            </div>

            <div className="flex md:hidden items-center">
              <button
                className="p-2 text-foreground hover:text-signal transition-colors"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="fixed inset-0 bg-console/95 backdrop-blur-md" onClick={() => setIsMobileMenuOpen(false)} />
          <div className="fixed top-[53px] left-0 right-0 bg-panel border-b border-line shadow-2xl">
            <div className="flex flex-col p-4 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={cn(
                    "px-4 py-3 text-left data text-xs uppercase tracking-[0.22em] rounded-md transition-colors",
                    activeSection === item.href.slice(1)
                      ? "text-signal bg-signal/10"
                      : "text-dim hover:text-foreground hover:bg-console/60",
                  )}
                >
                  {item.label}
                </button>
              ))}
              <a
                href="/Resume.pdf"
                download
                className="mt-2 inline-flex items-center justify-center gap-2 data text-xs uppercase tracking-[0.22em] border border-line px-4 py-3 rounded-md text-foreground hover:border-signal/60 hover:text-signal transition"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
