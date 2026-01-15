"use client"

import { useState } from "react"
import { X, Play } from "lucide-react"
import { portfolioItems } from "@/lib/config"
import { getWhatsAppLink } from "@/lib/whatsapp"

interface VideoModalProps {
  videoId: number
  onClose: () => void
}

export function VideoModal({ videoId, onClose }: VideoModalProps) {
  const video = portfolioItems.find((v) => v.id === videoId)
  const [showPhoneSelector, setShowPhoneSelector] = useState(false)

  if (!video) return null

  const phones = ["+91 7695822300", "+91 7540066492"]

  const handleGetThisStyle = (phone: string) => {
    const message = `Hi MMeditz, I want a ${video.duration} reel edit. Style: ${video.category}. Reference: ${video.title}. Can you edit something similar? Available on WhatsApp?`
    window.open(getWhatsAppLink(phone, message), "_blank")
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div
        className="relative w-full max-w-2xl rounded-xl bg-background p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 p-2 hover:bg-accent/20 rounded-lg transition-colors"
        >
          <X className="h-6 w-6 text-muted-foreground" />
        </button>

        {/* Video Container */}
        <div className="relative mb-6 aspect-video w-full rounded-lg bg-black overflow-hidden">
          <img src={video.thumbnail || "/placeholder.svg"} alt={video.title} className="h-full w-full object-cover" />
          <div className="absolute inset-0 flex items-center justify-center">
            <button className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/80 text-white transition-all hover:bg-accent hover:scale-110">
              <Play className="h-8 w-8 fill-current" />
            </button>
          </div>
          <p className="absolute bottom-3 right-3 rounded bg-black/70 px-2 py-1 text-xs text-white">
            {video.platform === "Drive" && "Drive preview — click play or open link"}
          </p>
        </div>

        {/* Video Info */}
        <div className="mb-4">
          <h2 className="text-2xl font-bold text-foreground mb-2">{video.title}</h2>
          <p className="text-muted-foreground mb-3">{video.description}</p>
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-accent/10 px-3 py-1 text-sm text-accent">{video.category}</span>
            <span className="rounded-full bg-muted px-3 py-1 text-sm text-muted-foreground">{video.duration}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href={video.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 rounded-lg bg-muted px-4 py-2 text-center text-sm font-medium text-muted-foreground transition-all hover:bg-muted/80"
          >
            Open in Drive
          </a>
          <div className="relative flex-1">
            <button
              onClick={() => setShowPhoneSelector(!showPhoneSelector)}
              className="w-full rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-all hover:bg-accent/90"
            >
              Get This Style
            </button>
            {showPhoneSelector && (
              <div className="absolute bottom-full mb-2 w-full rounded-lg bg-background border border-accent/30 shadow-lg">
                {phones.map((phone) => (
                  <button
                    key={phone}
                    onClick={() => {
                      handleGetThisStyle(phone)
                      setShowPhoneSelector(false)
                    }}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-accent/10 transition-colors"
                  >
                    {phone}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
