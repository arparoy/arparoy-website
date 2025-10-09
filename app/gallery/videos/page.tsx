import { Navigation } from "@/components/navigation"
import { VideoGallery } from "@/components/video-gallery"
import { Footer } from "@/components/footer"

export default function VideosPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen pt-16">
        <div className="py-20">
          <VideoGallery />
        </div>
        <Footer />
      </main>
    </>
  )
}
