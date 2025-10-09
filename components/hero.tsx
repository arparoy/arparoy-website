"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-pink-300/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-rose-300/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-200/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 text-center max-w-5xl mx-auto">
        <div className="glass-card rounded-3xl p-12 md:p-16 mb-8">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 text-balance">
            <span className="bg-gradient-to-r from-pink-600 via-rose-500 to-pink-600 bg-clip-text text-transparent">
              Arpa Roy
            </span>
          </h1>
          <p className="text-2xl md:text-3xl text-foreground/80 mb-4 font-light">Bangladeshi & Poland Model</p>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            Explore the stunning portfolio of fashion, beauty, and lifestyle content
          </p>
        </div>

        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/gallery/photos">
            <Button size="lg" className="glass-button text-foreground font-semibold px-8 py-6 text-lg rounded-2xl">
              View Gallery
              <ArrowDown className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Link href="/gallery/videos">
            <Button
              size="lg"
              variant="outline"
              className="glass-button text-foreground font-semibold px-8 py-6 text-lg rounded-2xl bg-transparent"
            >
              Watch Videos
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
