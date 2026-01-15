"use client"

import type React from "react"

import { useState } from "react"
import { brandConfig } from "@/lib/config"
import { getWhatsAppLink, getCallLink, getEmailLink } from "@/lib/whatsapp"
import { Mail, MessageCircle, Phone } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    videoType: "",
    duration: "30s",
    footageLink: "",
    notes: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const message = `Hi MMeditz,

Name: ${formData.name}
Phone: ${formData.phone}
Video Type: ${formData.videoType}
Duration: ${formData.duration}
Footage Link: ${formData.footageLink}
Notes: ${formData.notes || "None"}

I'd like to discuss an edit.`

    window.open(getWhatsAppLink(brandConfig.contact.whatsapp[0], message), "_blank")
  }

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-4 text-4xl font-bold text-foreground">Get in Touch</h1>
          <p className="text-lg text-muted-foreground">
            Have questions? Ready to book? We're here to help. Fastest response via WhatsApp!
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="border-t border-accent/10 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid gap-12 md:grid-cols-2">
          {/* Contact Info */}
          <div>
            <h2 className="mb-8 text-3xl font-bold text-foreground">Direct Contact</h2>

            {/* WhatsApp */}
            <div className="mb-8">
              <h3 className="mb-4 font-semibold text-foreground flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-accent" />
                WhatsApp (Fastest Response)
              </h3>
              <div className="space-y-3">
                {brandConfig.contact.whatsapp.map((phone) => (
                  <a
                    key={phone}
                    href={getWhatsAppLink(phone, "Hi MMeditz! I'd like to know more.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-lg bg-accent/10 p-4 text-accent font-medium transition-all hover:bg-accent/20"
                  >
                    {phone}
                  </a>
                ))}
              </div>
            </div>

            {/* Phone */}
            <div className="mb-8">
              <h3 className="mb-4 font-semibold text-foreground flex items-center gap-2">
                <Phone className="h-5 w-5 text-accent" />
                Call Us
              </h3>
              <div className="space-y-3">
                {brandConfig.contact.whatsapp.map((phone) => (
                  <a
                    key={phone}
                    href={getCallLink(phone)}
                    className="block rounded-lg bg-muted p-4 text-muted-foreground font-medium transition-all hover:bg-muted/80"
                  >
                    {phone}
                  </a>
                ))}
              </div>
            </div>

            {/* Email */}
            <div>
              <h3 className="mb-4 font-semibold text-foreground flex items-center gap-2">
                <Mail className="h-5 w-5 text-accent" />
                Email Us
              </h3>
              <div className="space-y-3">
                {brandConfig.contact.email.map((email) => (
                  <a
                    key={email}
                    href={getEmailLink(email, "MMeditz Inquiry")}
                    className="block rounded-lg bg-muted p-4 text-muted-foreground font-medium transition-all hover:bg-muted/80 truncate"
                  >
                    {email}
                  </a>
                ))}
              </div>
            </div>

            {/* Social */}
            <div className="mt-12 pt-8 border-t border-accent/10">
              <h3 className="mb-4 font-semibold text-foreground">Follow Us</h3>
              <p className="text-muted-foreground mb-3">Instagram: {brandConfig.contact.instagram}</p>
              <p className="text-muted-foreground">YouTube: {brandConfig.contact.youtube}</p>
            </div>
          </div>

          {/* Booking Form */}
          <div>
            <h2 className="mb-8 text-3xl font-bold text-foreground">Quick Booking Form</h2>
            <form onSubmit={handleSubmit} className="rounded-xl bg-muted/50 p-8 border border-accent/10">
              <div className="mb-6">
                <label className="block text-sm font-medium text-foreground mb-2">Your Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full rounded-lg border border-accent/20 bg-background px-4 py-2 text-foreground placeholder-muted-foreground focus:border-accent focus:outline-none"
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-foreground mb-2">WhatsApp / Phone</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full rounded-lg border border-accent/20 bg-background px-4 py-2 text-foreground placeholder-muted-foreground focus:border-accent focus:outline-none"
                  placeholder="Your phone"
                  required
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-foreground mb-2">Video Type</label>
                <select
                  value={formData.videoType}
                  onChange={(e) => setFormData({ ...formData, videoType: e.target.value })}
                  className="w-full rounded-lg border border-accent/20 bg-background px-4 py-2 text-foreground focus:border-accent focus:outline-none"
                  required
                >
                  <option value="">Select video type</option>
                  {brandConfig.categories
                    .filter((c) => c.id !== "all")
                    .map((cat) => (
                      <option key={cat.id} value={cat.label}>
                        {cat.label}
                      </option>
                    ))}
                </select>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-foreground mb-2">Duration</label>
                <select
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                  className="w-full rounded-lg border border-accent/20 bg-background px-4 py-2 text-foreground focus:border-accent focus:outline-none"
                >
                  <option value="15s">15 seconds</option>
                  <option value="30s">30 seconds</option>
                  <option value="60s">60 seconds</option>
                  <option value="custom">Custom (discuss)</option>
                </select>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-foreground mb-2">
                  Footage Link (Drive/WeTransfer)
                </label>
                <input
                  type="url"
                  value={formData.footageLink}
                  onChange={(e) => setFormData({ ...formData, footageLink: e.target.value })}
                  className="w-full rounded-lg border border-accent/20 bg-background px-4 py-2 text-foreground placeholder-muted-foreground focus:border-accent focus:outline-none"
                  placeholder="https://..."
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-foreground mb-2">Additional Notes</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full rounded-lg border border-accent/20 bg-background px-4 py-2 text-foreground placeholder-muted-foreground focus:border-accent focus:outline-none resize-none"
                  rows={3}
                  placeholder="Any specific requests, music preference, or reference videos?"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-accent px-6 py-3 font-semibold text-white transition-all hover:bg-accent/90"
              >
                Send via WhatsApp
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-accent/10 bg-muted/30 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-12 text-center text-3xl font-bold text-foreground">Before You Contact Us</h2>
          <div className="space-y-6">
            {[
              {
                q: "What's the fastest way to reach you?",
                a: "WhatsApp! Fastest responses on WhatsApp messages. We usually reply within a few hours.",
              },
              {
                q: "How quickly can you respond?",
                a: "Within 2–4 hours during working hours. Urgent requests can be discussed on WhatsApp.",
              },
              {
                q: "Do you take urgent same-day edits?",
                a: "Yes, based on availability and complexity. Ask on WhatsApp and we'll confirm ASAP.",
              },
              {
                q: "Can I send footage over WhatsApp?",
                a: "Yes, but for large files, use Google Drive, WeTransfer, or DropBox and share the link.",
              },
              {
                q: "What if I don't have a footage link ready?",
                a: "No problem! Send us a message and we can discuss before you upload the footage.",
              },
            ].map((faq, idx) => (
              <div key={idx}>
                <h3 className="mb-2 font-bold text-foreground">{faq.q}</h3>
                <p className="text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
