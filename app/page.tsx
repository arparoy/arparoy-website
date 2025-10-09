import { DriveLinks } from "@/components/drive-links"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"
import { AlertCircle, ArrowDown } from "lucide-react"
import Image from "next/image"

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen pt-16">
        <section className="py-12 px-4">
          <div className="container mx-auto max-w-4xl">
            <div className="flex flex-col items-center justify-center gap-6">
              <div className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-pink-400/50 shadow-2xl">
                <Image src="/images/profile.jpg" alt="Arpa Roy Profile Picture" fill className="object-cover" />
              </div>
              <div className="text-center">
                <h1 className="text-5xl font-bold bg-gradient-to-r from-pink-600 to-rose-500 bg-clip-text text-transparent mb-2">
                  Arpa Roy
                </h1>
                <p className="text-xl text-muted-foreground">Bangladeshi & Poland Model</p>
                <p className="text-lg text-foreground/70 mt-2">
                  Explore the stunning portfolio of fashion, beauty, and lifestyle content
                </p>
              </div>
            </div>
          </div>
        </section>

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
                <div className="bg-gradient-to-r from-pink-500/20 to-rose-500/20 rounded-xl p-6 mt-6 border border-pink-300/30">
                  <div className="flex items-center gap-3 mb-3">
                    <ArrowDown className="h-6 w-6 text-pink-500 animate-bounce" />
                    <h3 className="text-xl font-bold text-foreground">Get All Videos & Pictures</h3>
                  </div>
                  <p className="text-foreground/80">
                    Scroll down to see different drive links where you can access and download her complete collection
                    of photos and videos. Multiple cloud storage options are available for your convenience!
                  </p>
                </div>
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
