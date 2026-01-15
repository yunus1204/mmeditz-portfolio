import { Check, ArrowRight } from "lucide-react"
import { brandConfig } from "@/lib/config"
import { getWhatsAppLink } from "@/lib/whatsapp"

export const metadata = {
  title: "Services - MMeditz Video Editing",
  description: "Professional video editing services for reels, shorts, events, and businesses.",
}

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-6 text-4xl font-bold text-foreground">Video Editing Services</h1>
          <p className="text-lg text-muted-foreground">
            Professional, premium edits for every type of content. Whether it's a personal moment or a business
            showcase, we've got you covered.
          </p>
        </div>
      </section>

      {/* Service Cards */}
      <section className="border-t border-accent/10 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 md:grid-cols-2">
            {brandConfig.services.map((service) => (
              <div key={service.id} className="rounded-xl bg-muted/50 p-8 border border-accent/10">
                <h3 className="mb-4 text-2xl font-bold text-foreground">{service.title}</h3>
                <p className="mb-6 text-muted-foreground">{service.description}</p>

                {/* Category specifics */}
                <div className="mb-8 space-y-3">
                  {service.id === 1 && (
                    <>
                      <p className="text-sm font-semibold text-foreground">Perfect for:</p>
                      <ul className="space-y-2 text-muted-foreground">
                        <li className="flex gap-2 items-start">
                          <Check className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                          <span>Instagram Reels & TikTok Shorts</span>
                        </li>
                        <li className="flex gap-2 items-start">
                          <Check className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                          <span>Beat-synced transitions & effects</span>
                        </li>
                        <li className="flex gap-2 items-start">
                          <Check className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                          <span>Captions & trending audio sync</span>
                        </li>
                      </ul>
                    </>
                  )}
                  {service.id === 2 && (
                    <>
                      <p className="text-sm font-semibold text-foreground">Includes:</p>
                      <ul className="space-y-2 text-muted-foreground">
                        <li className="flex gap-2 items-start">
                          <Check className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                          <span>Smooth transitions & color grading</span>
                        </li>
                        <li className="flex gap-2 items-start">
                          <Check className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                          <span>Emotional storytelling with music</span>
                        </li>
                        <li className="flex gap-2 items-start">
                          <Check className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                          <span>Cinematic effects & B-roll enhancements</span>
                        </li>
                      </ul>
                    </>
                  )}
                  {service.id === 3 && (
                    <>
                      <p className="text-sm font-semibold text-foreground">Features:</p>
                      <ul className="space-y-2 text-muted-foreground">
                        <li className="flex gap-2 items-start">
                          <Check className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                          <span>Dynamic montages with transitions</span>
                        </li>
                        <li className="flex gap-2 items-start">
                          <Check className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                          <span>Background music & ambient sounds</span>
                        </li>
                        <li className="flex gap-2 items-start">
                          <Check className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                          <span>Text overlays & date stamps</span>
                        </li>
                      </ul>
                    </>
                  )}
                  {service.id === 4 && (
                    <>
                      <p className="text-sm font-semibold text-foreground">Best for:</p>
                      <ul className="space-y-2 text-muted-foreground">
                        <li className="flex gap-2 items-start">
                          <Check className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                          <span>Testimonial compilation videos</span>
                        </li>
                        <li className="flex gap-2 items-start">
                          <Check className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                          <span>Product demos with smooth panning</span>
                        </li>
                        <li className="flex gap-2 items-start">
                          <Check className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                          <span>Professional branding & intro animations</span>
                        </li>
                      </ul>
                    </>
                  )}
                </div>

                <a
                  href={getWhatsAppLink(
                    brandConfig.contact.whatsapp[0],
                    `Hi MMeditz, I'm interested in ${service.title}`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-accent font-semibold transition-all hover:gap-3"
                >
                  Get Started <ArrowRight className="h-5 w-5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="border-t border-accent/10 bg-muted/30 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-12 text-center text-3xl font-bold text-foreground">Our Editing Process</h2>
          <div className="space-y-8">
            {[
              {
                step: 1,
                title: "Upload Your Footage",
                desc: "Send raw clips via Google Drive, WeTransfer, or WhatsApp with any references or preferences.",
              },
              {
                step: 2,
                title: "Discuss Your Vision",
                desc: "We'll confirm the editing style, music preferences, pacing, and any specific requirements.",
              },
              {
                step: 3,
                title: "Editing Begins",
                desc: "Professional editing with color grading, transitions, effects, and captions—all optimized for Reels/Shorts.",
              },
              {
                step: 4,
                title: "Preview & Review",
                desc: "You get the first look. Request revisions (up to 3) until it's perfect.",
              },
              {
                step: 5,
                title: "Final Delivery",
                desc: "Export-ready video optimized for your platform. Post and watch it perform!",
              },
            ].map((process) => (
              <div key={process.step} className="flex gap-6">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-accent text-white font-bold">
                  {process.step}
                </div>
                <div className="flex-1 pt-1.5">
                  <h3 className="mb-2 font-bold text-foreground">{process.title}</h3>
                  <p className="text-muted-foreground">{process.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Don't Do */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 text-3xl font-bold text-foreground">Quick FAQs</h2>
          <div className="space-y-6">
            {[
              {
                q: "Do you provide raw footage?",
                a: "No. We provide export-ready videos optimized for Reels, Shorts, and YouTube.",
              },
              {
                q: "Can you add voiceovers or dubbing?",
                a: "We can add existing voiceover audio you provide. Dubbing requires custom quote.",
              },
              {
                q: "What file formats do you accept?",
                a: "MP4, MOV, AVI, WebM. Any high-quality video file works!",
              },
              {
                q: "Can you work with tight deadlines?",
                a: "Yes! Urgent delivery available based on discussion. Message us for same-day quotes.",
              },
              {
                q: "Do you offer monthly retainer plans?",
                a: "Absolutely. Bulk edits and monthly plans available at custom rates.",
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

      {/* CTA */}
      <section className="border-t border-accent/10 bg-gradient-to-r from-accent/10 to-accent/5 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-6 text-3xl font-bold text-foreground">Ready to transform your footage?</h2>
          <a
            href={getWhatsAppLink(
              brandConfig.contact.whatsapp[0],
              "Hi MMeditz, I'd like to book a video edit. What's the process?",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-lg bg-accent px-8 py-3 font-semibold text-white transition-all hover:bg-accent/90"
          >
            Message Now
          </a>
        </div>
      </section>
    </div>
  )
}
