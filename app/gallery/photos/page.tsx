import { Navigation } from "@/components/navigation"
import { ImageGallery } from "@/components/image-gallery"
import { Footer } from "@/components/footer"

export default function PhotosPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen pt-16">
        <div className="py-20">
          <ImageGallery />
        </div>
        <Footer />
      </main>
    </>
  )
}
