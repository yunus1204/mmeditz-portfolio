import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FloatingWhatsApp } from "@/components/floating-whatsapp"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "MMeditz - Professional Video Editing Service",
  description:
    "Turn raw clips into scroll-stopping stories. Professional video editing for reels, shorts, events, and businesses. 2-3 day delivery, worldwide service.",
  generator: "v0.app",
  openGraph: {
    title: "MMeditz - Professional Video Editing",
    description: "Scroll-stopping reels & shorts edited to feel premium.",
    type: "website",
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
    <html lang="en" className="dark">
      <body className={`font-sans antialiased bg-background text-foreground`}>
        <Header />
        {children}
        <FloatingWhatsApp />
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
