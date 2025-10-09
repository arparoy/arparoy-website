import { Navigation } from "@/components/navigation"
import { About } from "@/components/about"
import { Footer } from "@/components/footer"

export default function AboutPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen pt-16">
        <div className="py-20">
          <About />
        </div>
        <Footer />
      </main>
    </>
  )
}
