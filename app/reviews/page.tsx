"use client"

import type React from "react"

import { useState } from "react"
import { Star } from "lucide-react"
import { testimonials, brandConfig } from "@/lib/config"
import { getWhatsAppLink } from "@/lib/whatsapp"

export default function ReviewsPage() {
  const [formData, setFormData] = useState({
    name: "",
    message: "",
    phone: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const message = `New feedback: ${formData.name} - "${formData.message}"${
      formData.phone ? ` (${formData.phone})` : ""
    }`
    window.open(getWhatsAppLink(brandConfig.contact.whatsapp[0], message), "_blank")
  }

  return (
    <div className="min-h-screen">
      {/* Reviews Grid */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h1 className="mb-4 text-4xl font-bold text-foreground">Client Testimonials</h1>
            <p className="text-lg text-muted-foreground">Real feedback from real clients who've worked with MMeditz</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="rounded-xl bg-muted/50 p-6 border border-accent/10">
                <div className="mb-4 flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="mb-6 text-muted-foreground italic">"{testimonial.message}"</p>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feedback Form */}
      <section className="border-t border-accent/10 bg-muted/30 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <div className="mb-8 text-center">
            <h2 className="mb-3 text-3xl font-bold text-foreground">Share Your Experience</h2>
            <p className="text-muted-foreground">Your feedback helps us improve. Let us know what you think!</p>
          </div>

          <form onSubmit={handleSubmit} className="rounded-xl bg-background p-8 border border-accent/10">
            <div className="mb-6">
              <label className="block text-sm font-medium text-foreground mb-2">Your Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full rounded-lg border border-accent/20 bg-muted/50 px-4 py-2 text-foreground placeholder-muted-foreground focus:border-accent focus:outline-none"
                placeholder="Your name"
                required
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-foreground mb-2">Your Message</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full rounded-lg border border-accent/20 bg-muted/50 px-4 py-2 text-foreground placeholder-muted-foreground focus:border-accent focus:outline-none resize-none"
                rows={4}
                placeholder="Tell us about your experience..."
                required
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-foreground mb-2">Phone (optional)</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full rounded-lg border border-accent/20 bg-muted/50 px-4 py-2 text-foreground placeholder-muted-foreground focus:border-accent focus:outline-none"
                placeholder="Your phone number"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-accent px-6 py-3 font-semibold text-white transition-all hover:bg-accent/90"
            >
              Send Feedback
            </button>
          </form>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-accent/10 bg-gradient-to-r from-accent/10 to-accent/5 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-6 text-3xl font-bold text-foreground">Want results like this?</h2>
          <a
            href={getWhatsAppLink(
              brandConfig.contact.whatsapp[0],
              "Hi MMeditz, I'd like to get an edit like the testimonials shown!",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-lg bg-accent px-8 py-3 font-semibold text-white transition-all hover:bg-accent/90"
          >
            WhatsApp Now
          </a>
        </div>
      </section>
    </div>
  )
}
