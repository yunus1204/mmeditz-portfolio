"use client"

import { useState } from "react"
import { portfolioItems, brandConfig } from "@/lib/config"
import { VideoModal } from "./video-modal"
import { Play } from "lucide-react"

interface PortfolioGridProps {
  showFilters?: boolean
  limit?: number
}

export function PortfolioGrid({ showFilters = true, limit }: PortfolioGridProps) {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedVideo, setSelectedVideo] = useState<number | null>(null)

  const filtered =
    selectedCategory === "all" ? portfolioItems : portfolioItems.filter((item) => item.category === selectedCategory)

  const displayed = limit ? filtered.slice(0, limit) : filtered

  return (
    <>
      {showFilters && (
        <div className="mb-8 flex flex-wrap gap-2">
          {brandConfig.categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                selectedCategory === category.id
                  ? "bg-accent text-white"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      )}

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {displayed.map((item) => (
          <button
            key={item.id}
            onClick={() => setSelectedVideo(item.id)}
            className="group relative overflow-hidden rounded-lg bg-muted transition-all hover:shadow-lg"
          >
            <img
              src={item.thumbnail || "/placeholder.svg"}
              alt={item.title}
              className="h-48 w-full object-cover transition-transform group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 transition-all group-hover:bg-black/40 flex items-center justify-center">
              <Play className="h-12 w-12 text-white opacity-0 transition-opacity group-hover:opacity-100 fill-white" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
              <p className="text-sm text-accent mb-1">{item.category}</p>
              <h3 className="font-bold text-white text-left">{item.title}</h3>
              <p className="text-xs text-gray-300 mt-1">{item.duration}</p>
            </div>
          </button>
        ))}
      </div>

      {selectedVideo && <VideoModal videoId={selectedVideo} onClose={() => setSelectedVideo(null)} />}
    </>
  )
}
