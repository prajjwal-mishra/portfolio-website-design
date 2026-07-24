import type React from "react"
import type { Metadata } from "next"
import { Barlow_Condensed, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { MotionProvider } from "@/components/motion-provider"
import "./globals.css"

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-barlow",
})
const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-sans",
})
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
})

const siteDescription =
  "AI Engineer with 6+ years across healthcare, consulting, and research. LLM systems (LangGraph, RAG, fine-tuning, evaluation), real-time data platforms, and cloud-native backends."

export const metadata: Metadata = {
  metadataBase: new URL("https://prajjwal-sde.vercel.app"),
  title: "Prajjwal Mishra | AI Engineer",
  description: siteDescription,
  openGraph: {
    title: "Prajjwal Mishra | AI Engineer",
    description: siteDescription,
    url: "https://prajjwal-sde.vercel.app",
    siteName: "Prajjwal Mishra",
    type: "website",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Prajjwal Mishra, AI Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prajjwal Mishra | AI Engineer",
    description: siteDescription,
    images: ["/og.jpg"],
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`dark ${barlow.variable} ${plexSans.variable} ${plexMono.variable}`}>
      <body className={`font-sans antialiased`}>
        <MotionProvider>{children}</MotionProvider>
        <Analytics />
      </body>
    </html>
  )
}
