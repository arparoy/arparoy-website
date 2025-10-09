import { Hero } from "@/components/hero"
import { DriveLinks } from "@/components/drive-links"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"
import { AlertCircle } from "lucide-react"
import Image from "next/image"

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen pt-16">
        <Hero />

        <section className="py-12 px-4">
          <div className="container mx-auto max-w-4xl">
            <div className="glass-card rounded-2xl p-8 border-2 border-pink-300/30">
              <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-pink-600 to-rose-500 bg-clip-text text-transparent">
                Welcome to Arpa Roy's Gallery
              </h2>
              <div className="space-y-4 text-foreground/80 leading-relaxed">
                <p>
                  Arpa Roy is a popular Bangladeshi and Polish model who has gained significant attention on OnlyFans
                  and various social media platforms. She is known for her stunning photoshoots, exclusive video
                  content, and engaging personality that has captivated audiences worldwide.
                </p>
                <p>
                  As an OnlyFans content creator, Arpa Roy shares exclusive photos, videos, and behind-the-scenes
                  content with her subscribers. Her content showcases her modeling work, lifestyle, and personal moments
                  that fans can't find anywhere else. She regularly updates her platforms with fresh content, keeping
                  her audience engaged and entertained.
                </p>
                <p>
                  This website serves as a collection hub where you can browse through publicly available photos and
                  videos, and access direct links to various cloud storage platforms where more content is archived.
                  Explore the galleries to see her stunning photoshoots and video content.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden border-2 border-pink-300/30">
                  <Image
                    src="/images/home-cover1.jpg"
                    alt="Arpa Roy Featured Photo 1"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden border-2 border-pink-300/30">
                  <Image
                    src="/images/home-cover2.jpg"
                    alt="Arpa Roy Featured Photo 2"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6 border-2 border-pink-300/30 mt-6">
              <div className="flex items-start gap-4">
                <AlertCircle className="h-6 w-6 text-pink-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Important Notice</h3>
                  <p className="text-muted-foreground">
                    This website is not authorized by Arpa Roy. We just collected photos and videos that are available
                    on the internet for informational and entertainment purposes only.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <DriveLinks />
        <Footer />
      </main>
    </>
  )
}
