import { Navigation } from "@/components/navigation"
import { VideoGallery } from "@/components/video-gallery"
import { Footer } from "@/components/footer"
import { Info, Home } from "lucide-react"
import Link from "next/link"

export default function VideosPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen pt-16">
        <section className="py-8 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="glass-card rounded-2xl p-6 border-2 border-pink-300/30 mb-8">
              <div className="flex items-start gap-4">
                <Info className="h-6 w-6 text-pink-500 flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-foreground mb-2">Sample Videos Gallery</h3>
                  <p className="text-muted-foreground mb-4">
                    These are sample videos of Arpa Roy. For the complete collection and to download all her videos,
                    please go to the home page and scroll down to see the drive links section where you can access and
                    enjoy her full content library.
                  </p>
                  <Link
                    href="/"
                    className="inline-flex items-center gap-2 glass-button px-6 py-3 rounded-xl hover:scale-105 transition-transform"
                  >
                    <Home className="h-4 w-4" />
                    Go to Home Page for Drive Links
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="py-12">
          <VideoGallery />
        </div>
        <Footer />
      </main>
    </>
  )
}
