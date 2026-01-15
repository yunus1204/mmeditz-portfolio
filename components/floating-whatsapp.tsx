"use client"

import { MessageCircle } from "lucide-react"
import { brandConfig } from "@/lib/config"
import { getWhatsAppLink } from "@/lib/whatsapp"
import { useState } from "react"

export function FloatingWhatsApp() {
  const [showNumbers, setShowNumbers] = useState(false)

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {showNumbers && (
        <div className="mb-4 flex flex-col gap-2 rounded-lg bg-background border border-accent/20 p-3 shadow-lg">
          {brandConfig.contact.whatsapp.map((num, idx) => (
            <a
              key={idx}
              href={getWhatsAppLink(num, "Hi MMeditz, I'd like to discuss my video editing needs.")}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-accent hover:text-accent/80 transition-colors"
            >
              {num}
            </a>
          ))}
        </div>
      )}
      <button
        onClick={() => setShowNumbers(!showNumbers)}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-white shadow-xl transition-all hover:bg-accent/90 hover:scale-110"
        aria-label="Open WhatsApp"
      >
        <MessageCircle className="h-7 w-7" />
      </button>
    </div>
  )
}
