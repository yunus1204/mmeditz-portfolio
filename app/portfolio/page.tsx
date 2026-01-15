import { PortfolioGrid } from "@/components/portfolio-grid"

export const metadata = {
  title: "Portfolio - MMeditz Video Editing",
  description: "View all of MMeditz's professional video editing work. Reels, shorts, events, and business videos.",
}

export default function PortfolioPage() {
  return (
    <div className="min-h-screen px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold text-foreground">My Portfolio</h1>
          <p className="text-lg text-muted-foreground">
            9 videos showcasing different styles and categories. Filter by type to find your inspiration.
          </p>
        </div>
        <PortfolioGrid showFilters />
      </div>
    </div>
  )
}
