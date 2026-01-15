"use client"
import { brandConfig, faqData } from "@/lib/config"
import { getWhatsAppLink } from "@/lib/whatsapp"
import { Check, ArrowRight } from "lucide-react"

export default function PricingPage() {
  return (
    <div className="min-h-screen">
      {/* Pricing Cards */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h1 className="mb-4 text-4xl font-bold text-foreground">Simple, Transparent Pricing</h1>
            <p className="text-lg text-muted-foreground">
              No hidden fees. No surprises. Just clean, professional edits.
            </p>
          </div>

          {/* Main Pricing Cards */}
          <div className="grid gap-8 md:grid-cols-2 max-w-3xl mx-auto mb-12">
            {/* First-Time */}
            <div className="relative rounded-xl bg-background border-2 border-accent/30 p-8">
              <div className="absolute -top-4 left-6 rounded-full bg-accent px-4 py-1 text-sm font-semibold text-white">
                Best for Trying
              </div>
              <h3 className="mb-2 text-xl font-bold text-foreground">First-Time Trial Edit</h3>
              <div className="mb-6">
                <p className="text-4xl font-bold text-foreground">
                  {brandConfig.currency}
                  {brandConfig.pricing.firstTime}
                </p>
                <p className="text-muted-foreground">per {brandConfig.pricing.duration}</p>
              </div>
              <ul className="mb-8 space-y-3">
                {[
                  "3 revisions included",
                  "2–3 day delivery",
                  "Reels/Shorts ready",
                  "Clean cuts & pacing",
                  "Beat sync (if music provided)",
                  "Basic color correction",
                ].map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className="h-5 w-5 flex-shrink-0 text-accent mt-0.5" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
              <a
                href={getWhatsAppLink(
                  brandConfig.contact.whatsapp[0],
                  `Hi MMeditz, I want to try the first-time trial edit for ₹${brandConfig.pricing.firstTime}.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full rounded-lg bg-accent px-6 py-3 text-center font-semibold text-white transition-all hover:bg-accent/90"
              >
                Start Trial
              </a>
            </div>

            {/* Repeat Customer */}
            <div className="rounded-xl bg-background border-2 border-accent/20 p-8">
              <div className="mb-2 text-sm font-semibold text-muted-foreground">NEXT TIME ONWARDS</div>
              <h3 className="mb-2 text-xl font-bold text-foreground">Repeat Customer Edit</h3>
              <div className="mb-6">
                <p className="text-4xl font-bold text-foreground">
                  {brandConfig.currency}
                  {brandConfig.pricing.repeat}
                </p>
                <p className="text-muted-foreground">per {brandConfig.pricing.duration}</p>
              </div>
              <ul className="mb-8 space-y-3">
                {[
                  "3 revisions included",
                  "2–3 day delivery",
                  "Reels/Shorts ready",
                  "Everything in Trial Edition",
                  "Priority in queue",
                  "Faster communication",
                ].map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className="h-5 w-5 flex-shrink-0 text-accent mt-0.5" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
              <a
                href={getWhatsAppLink(
                  brandConfig.contact.whatsapp[0],
                  `Hi MMeditz, ready for my next edit at ₹${brandConfig.pricing.repeat}!`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full rounded-lg bg-accent/20 px-6 py-3 text-center font-semibold text-accent transition-all hover:bg-accent/30"
              >
                Message Now
              </a>
            </div>
          </div>

          {/* Custom Quotes */}
          <div className="rounded-xl bg-muted/50 border border-accent/10 p-8 max-w-2xl mx-auto">
            <h3 className="mb-4 text-xl font-bold text-foreground">Need a Custom Quote?</h3>
            <p className="mb-6 text-muted-foreground">
              For longer videos, bulk edits, urgent delivery, or business packs—let's talk pricing.
            </p>
            <div className="space-y-3 mb-6">
              {[
                "Videos longer than 30 seconds",
                "Bulk / Monthly Creator Plans",
                "Urgent delivery (same-day possible)",
                "Business Pack (Testimonials + Showcase)",
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <ArrowRight className="h-4 w-4 text-accent" />
                  <span className="text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>
            <a
              href={getWhatsAppLink(
                brandConfig.contact.whatsapp[0],
                "Hi MMeditz, I need a custom quote for my project. Can we discuss pricing?",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-lg bg-accent px-6 py-2 font-semibold text-white transition-all hover:bg-accent/90"
            >
              Get Custom Quote
            </a>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="border-t border-accent/10 bg-muted/30 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-12 text-center text-3xl font-bold text-foreground">What's Included in Every Edit</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                title: "Clean Cuts & Pacing",
                desc: "Smooth transitions with perfect timing for maximum impact.",
              },
              {
                title: "Beat Sync",
                desc: "Music synced perfectly with your video (if music provided).",
              },
              {
                title: "Color Correction",
                desc: "Basic color grading to make your footage look polished.",
              },
              {
                title: "Export Ready",
                desc: "Final file optimized for Instagram Reels, TikTok, or YouTube Shorts.",
              },
              {
                title: "3 Revisions",
                desc: "Make changes until it's perfect. No limits on feedback rounds.",
              },
              {
                title: "Captions/Subtitles",
                desc: "Available on request to boost engagement.",
              },
            ].map((item, idx) => (
              <div key={idx}>
                <h3 className="mb-2 font-bold text-foreground">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-12 text-center text-3xl font-bold text-foreground">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {faqData.map((item, idx) => (
              <div key={idx} className="rounded-lg bg-muted/50 p-6 border border-accent/10">
                <h3 className="mb-3 font-bold text-foreground">{item.question}</h3>
                <p className="text-muted-foreground">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-accent/10 bg-gradient-to-r from-accent/10 to-accent/5 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-6 text-3xl font-bold text-foreground">Ready to get your edit?</h2>
          <a
            href={getWhatsAppLink(brandConfig.contact.whatsapp[0], "Hi MMeditz, I'm ready to start my video edit!")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-lg bg-accent px-8 py-3 font-semibold text-white transition-all hover:bg-accent/90"
          >
            Message on WhatsApp
          </a>
        </div>
      </section>
    </div>
  )
}
