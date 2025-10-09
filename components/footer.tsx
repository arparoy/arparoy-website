import { Instagram, Facebook, Twitter, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="py-12 px-4 border-t border-border/50">
      <div className="max-w-6xl mx-auto">
        <div className="glass-card rounded-2xl p-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-rose-500 bg-clip-text text-transparent mb-2">
                Arpa Roy
              </h3>
              <p className="text-muted-foreground">Bangladeshi & Poland Model</p>
            </div>

            <div className="flex gap-4">
              <a
                href="#"
                className="glass-button p-3 rounded-xl hover:scale-110 transition-transform"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="glass-button p-3 rounded-xl hover:scale-110 transition-transform"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="glass-button p-3 rounded-xl hover:scale-110 transition-transform"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="glass-button p-3 rounded-xl hover:scale-110 transition-transform"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-border/30 text-center text-sm text-muted-foreground">
            <p>© 2025 Arpa Roy. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
