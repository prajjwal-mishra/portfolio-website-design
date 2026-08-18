"use client"

import type React from "react"

import { Mail, Github, Linkedin, MapPin, Send } from "lucide-react"
import { motion } from "framer-motion"

export function Contact() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.target as HTMLFormElement
    const name = (form.elements.namedItem("name") as HTMLInputElement)?.value ?? ""
    const email = (form.elements.namedItem("email") as HTMLInputElement)?.value ?? ""
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement)?.value ?? ""

    const subject = encodeURIComponent(`Portfolio contact from ${name}`)
    const body = encodeURIComponent(`${message}\n\nReply to: ${email}`)
    window.location.href = `mailto:prajjwal.mishra5428@gmail.com?subject=${subject}&body=${body}`
  }

  const fieldClass =
    "w-full bg-transparent border-0 border-b border-line rounded-none px-0 py-2.5 text-sm text-foreground placeholder:text-dim/50 focus:outline-none focus:border-signal focus-visible:outline-none transition-colors"

  return (
    <section id="contact" className="border-t border-line bg-panel/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-20 sm:py-28">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12"
        >
          {/* Left: big invitation */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <p className="section-key">handshake</p>
              <h2 className="display text-5xl sm:text-6xl md:text-8xl text-foreground">
                Get in
                <br />
                <span className="text-signal">Touch</span>
              </h2>
            </div>
            <p className="text-base sm:text-lg text-dim max-w-md leading-relaxed">
              I&apos;m always open to discussing new opportunities, collaborations, or interesting projects.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-3 text-dim">
                <MapPin className="h-4 w-4 text-signal shrink-0" />
                <span className="data text-sm">New York, US</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-signal shrink-0" />
                <a href="mailto:prajjwal.mishra5428@gmail.com" className="wire-link data text-sm break-all">
                  prajjwal.mishra5428@gmail.com
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-6 pt-4">
              <a
                href="https://github.com/prajjwal-mishra"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 data text-xs uppercase tracking-[0.2em] text-dim hover:text-signal transition-colors"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/prajjwal-mishra-2a9528152/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 data text-xs uppercase tracking-[0.2em] text-dim hover:text-signal transition-colors"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href="mailto:prajjwal.mishra5428@gmail.com"
                className="inline-flex items-center gap-2 data text-xs uppercase tracking-[0.2em] text-dim hover:text-signal transition-colors"
              >
                <Mail className="h-4 w-4" />
                Email
              </a>
            </div>
          </div>

          {/* Right: console form */}
          <div className="lg:col-span-5">
            <form onSubmit={handleSubmit} className="space-y-7 lg:pt-24">
              <div className="space-y-1.5">
                <label htmlFor="name" className="data text-[10px] uppercase tracking-[0.24em] text-dim">
                  Name
                </label>
                <input id="name" placeholder="Your name" required className={fieldClass} />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="email" className="data text-[10px] uppercase tracking-[0.24em] text-dim">
                  Email
                </label>
                <input id="email" type="email" placeholder="your.email@example.com" required className={fieldClass} />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="message" className="data text-[10px] uppercase tracking-[0.24em] text-dim">
                  Message
                </label>
                <textarea id="message" placeholder="Your message..." rows={5} required className={`${fieldClass} resize-none`} />
              </div>
              <button
                type="submit"
                className="group inline-flex w-full items-center justify-center gap-2 bg-signal text-[#1A1205] font-semibold text-sm px-5 py-3 rounded-md hover:brightness-110 transition"
              >
                <Send className="h-4 w-4" />
                Send Message
              </button>
              <p className="data text-[11px] text-dim/70 text-center">Opens your email client with the message pre-filled.</p>
            </form>
          </div>
        </motion.div>

        {/* Footer */}
        <div className="mt-20 sm:mt-24 pt-8 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="data text-xs text-dim">© {new Date().getFullYear()} Prajjwal Mishra. All rights reserved.</p>
          <a href="/Resume.pdf" download className="wire-link data text-xs text-dim">
            Download Resume (PDF)
          </a>
        </div>
      </div>
    </section>
  )
}
