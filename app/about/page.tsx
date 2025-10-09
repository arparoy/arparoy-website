import { Navigation } from "@/components/navigation"
import { About } from "@/components/about"
import { Footer } from "@/components/footer"
import Image from "next/image"

export default function AboutPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen pt-16">
        <section className="py-12 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border-2 border-pink-300/30 glass-card">
                <Image
                  src="/images/about-cover1.jpg"
                  alt="Arpa Roy Cover Photo 1"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border-2 border-pink-300/30 glass-card">
                <Image
                  src="/images/about-cover2.jpg"
                  alt="Arpa Roy Cover Photo 2"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border-2 border-pink-300/30 glass-card">
                <Image
                  src="/images/about-cover3.jpg"
                  alt="Arpa Roy Cover Photo 3"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </section>

        <div className="py-20">
          <About />
        </div>
        <Footer />
      </main>
    </>
  )
}
