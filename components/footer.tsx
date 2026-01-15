import Link from "next/link"
import { Mail, MessageCircle } from "lucide-react"
import { brandConfig } from "@/lib/config"
import { getWhatsAppLink, getEmailLink } from "@/lib/whatsapp"

export function Footer() {
  return (
    <footer className="border-t border-accent/10 bg-muted/30 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-lg font-bold text-white">
                M
              </div>
              <span className="text-lg font-bold text-foreground">MMeditz</span>
            </div>
            <p className="text-sm text-muted-foreground">{brandConfig.tagline}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-semibold text-foreground">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-accent transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-muted-foreground hover:text-accent transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-muted-foreground hover:text-accent transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-accent transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 font-semibold text-foreground">Contact</h3>
            <ul className="space-y-3 text-sm">
              {brandConfig.contact.whatsapp.map((phone) => (
                <li key={phone}>
                  <a
                    href={getWhatsAppLink(phone, "Hi MMeditz!")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {phone}
                  </a>
                </li>
              ))}
              {brandConfig.contact.email.map((email) => (
                <li key={email}>
                  <a
                    href={getEmailLink(email)}
                    className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                    <span className="truncate">{email}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="mb-4 font-semibold text-foreground">Follow Us</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <span className="text-muted-foreground">Instagram: {brandConfig.contact.instagram}</span>
              </li>
              <li>
                <span className="text-muted-foreground">YouTube: {brandConfig.contact.youtube}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-accent/10 pt-8 text-center text-sm text-muted-foreground">
          <p>© 2026 MMeditz. All rights reserved. Crafted with passion for scroll-stopping stories.</p>
        </div>
      </div>
    </footer>
  )
}
