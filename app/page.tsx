"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { brandConfig } from "@/lib/config"
import { getWhatsAppLink } from "@/lib/whatsapp"
import { PortfolioGrid } from "@/components/portfolio-grid"
import { useState } from "react"

export default function Home() {
  const [hoveredService, setHoveredService] = useState<number | null>(null)

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-block rounded-full bg-accent/10 px-4 py-2">
            <p className="text-sm font-medium text-accent">Professional Video Editing Service</p>
          </div>
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            Scroll-stopping Reels & Shorts, edited to feel premium.
          </h1>
          <p className="mb-8 text-lg text-muted-foreground sm:text-xl">
            MMeditz turns raw clips into clean, engaging videos for families, events, travel, and businesses. Worldwide
            remote service with 2–3 day delivery.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a
              href={getWhatsAppLink(
                brandConfig.contact.whatsapp[0],
                "Hi MMeditz, I want to discuss my video editing needs.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-accent px-8 py-3 text-lg font-semibold text-white transition-all hover:bg-accent/90 hover:shadow-lg"
            >
              WhatsApp Now
            </a>
            <Link
              href="/contact"
              className="rounded-lg border-2 border-accent/30 px-8 py-3 text-lg font-semibold text-accent transition-all hover:bg-accent/10"
            >
              Book a Call
            </Link>
            <Link
              href="/portfolio"
              className="rounded-lg bg-muted px-8 py-3 text-lg font-semibold text-muted-foreground transition-all hover:bg-muted/80"
            >
              View Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="border-y border-accent/10 bg-muted/30 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {[
              { icon: "⚡", text: "2–3 Day Delivery" },
              { icon: "✨", text: "3 Revisions Included" },
              { icon: "🌍", text: "Worldwide Remote" },
              { icon: "📱", text: "Reels/Shorts Ready" },
            ].map((badge, idx) => (
              <div key={idx} className="text-center">
                <p className="mb-2 text-3xl">{badge.icon}</p>
                <p className="text-sm font-medium text-muted-foreground">{badge.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold text-foreground">Watch My Work</h2>
            <p className="text-lg text-muted-foreground">
              Tap any video to preview. Want a similar style? Get it edited like this.
            </p>
          </div>
          <PortfolioGrid showFilters limit={6} />
          <div className="mt-8 text-center">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 font-semibold text-white transition-all hover:bg-accent/90"
            >
              View All 9 Videos <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="border-t border-accent/10 bg-muted/30 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-12 text-center text-4xl font-bold text-foreground">What I Edit</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {brandConfig.services.map((service) => (
              <div
                key={service.id}
                onMouseEnter={() => setHoveredService(service.id)}
                onMouseLeave={() => setHoveredService(null)}
                className="group rounded-xl bg-background p-6 transition-all hover:shadow-lg hover:border-accent/50 border border-accent/10"
              >
                <h3 className="mb-3 text-xl font-bold text-foreground">{service.title}</h3>
                <p className="mb-6 text-muted-foreground">{service.description}</p>
                <a
                  href={getWhatsAppLink(
                    brandConfig.contact.whatsapp[0],
                    `Hi MMeditz, I'm interested in ${service.title}`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-accent font-semibold transition-all group-hover:gap-2 flex items-center gap-1"
                >
                  Message on WhatsApp <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-12 text-center text-4xl font-bold text-foreground">How It Works</h2>
          <div className="space-y-6">
            {[
              { num: 1, title: "Share Your Clips", desc: "Send footage via Drive or WhatsApp" },
              { num: 2, title: "Tell Me Your Vibe", desc: "Describe your style and share references" },
              { num: 3, title: "I Edit", desc: "Professional editing with premium feel" },
              { num: 4, title: "Preview & Revise", desc: "Up to 3 revisions included" },
              { num: 5, title: "Final Export", desc: "Ready to post on Reels/Shorts" },
            ].map((step, idx) => (
              <div key={idx} className="flex gap-6">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-accent text-white font-bold">
                  {step.num}
                </div>
                <div className="flex-1 pt-1">
                  <h3 className="mb-1 font-bold text-foreground">{step.title}</h3>
                  <p className="text-muted-foreground">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Teaser */}
      <section className="border-t border-accent/10 bg-muted/30 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <h2 className="mb-8 text-4xl font-bold text-foreground">Simple, Clear Pricing</h2>
          <div className="grid gap-6 md:grid-cols-2 max-w-2xl mx-auto">
            <div className="rounded-xl bg-background p-8 border border-accent/20">
              <p className="mb-2 text-sm text-accent font-semibold">FIRST-TIME CUSTOMER</p>
              <p className="mb-2 text-3xl font-bold text-foreground">
                {brandConfig.currency}
                {brandConfig.pricing.firstTime}
              </p>
              <p className="mb-6 text-sm text-muted-foreground">per {brandConfig.pricing.duration} video</p>
              <a
                href={getWhatsAppLink(
                  brandConfig.contact.whatsapp[0],
                  "Hi MMeditz, I want to try the first-time trial edit for ₹150.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-lg bg-accent px-6 py-2 font-semibold text-white transition-all hover:bg-accent/90"
              >
                Start Trial Edit
              </a>
            </div>
            <div className="rounded-xl bg-background p-8 border border-accent/20">
              <p className="mb-2 text-sm text-accent font-semibold">REPEAT CUSTOMER</p>
              <p className="mb-2 text-3xl font-bold text-foreground">
                {brandConfig.currency}
                {brandConfig.pricing.repeat}
              </p>
              <p className="mb-6 text-sm text-muted-foreground">per {brandConfig.pricing.duration} video</p>
              <a
                href={getWhatsAppLink(brandConfig.contact.whatsapp[0], "Hi MMeditz, ready for my next edit!")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-lg bg-accent px-6 py-2 font-semibold text-white transition-all hover:bg-accent/90"
              >
                Message Now
              </a>
            </div>
          </div>
          <div className="mt-8">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 text-accent font-semibold hover:gap-3 transition-all"
            >
              See Full Pricing <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Teaser */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-12 text-center text-4xl font-bold text-foreground">Loved by Creators & Businesses</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                quote: "MMeditz transformed my raw footage into something amazing. The turnaround was lightning fast!",
                name: "Sarah Johnson",
                role: "Content Creator",
              },
              {
                quote: "Professional, responsive, and delivered exactly what I needed. Highly recommended!",
                name: "Raj Patel",
                role: "Business Owner",
              },
              {
                quote: "The testimonial videos boosted our credibility instantly. Will work together again!",
                name: "Emma Wilson",
                role: "Brand Manager",
              },
            ].map((testimonial, idx) => (
              <div key={idx} className="rounded-xl bg-muted/50 p-6 border border-accent/10">
                <p className="mb-4 text-muted-foreground italic">"{testimonial.quote}"</p>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/reviews"
              className="inline-flex items-center gap-2 text-accent font-semibold hover:gap-3 transition-all"
            >
              Read All Reviews <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-accent/10 bg-gradient-to-r from-accent/10 to-accent/5 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-6 text-4xl font-bold text-foreground">
            Send your clips today — get a clean edit in 2–3 days.
          </h2>
          <p className="mb-8 text-lg text-muted-foreground">No long wait, no compromise on quality. Ready to start?</p>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a
              href={getWhatsAppLink(
                brandConfig.contact.whatsapp[0],
                "Hi MMeditz, I'm ready to send my footage for editing!",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-accent px-8 py-3 text-lg font-semibold text-white transition-all hover:bg-accent/90 hover:shadow-lg"
            >
              WhatsApp Now
            </a>
            <Link
              href="/contact"
              className="rounded-lg border-2 border-accent/30 px-8 py-3 text-lg font-semibold text-accent transition-all hover:bg-accent/10"
            >
              Book a Call
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
