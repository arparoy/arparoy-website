import { Button } from "@/components/ui/button"
import { ExternalLink, ImageIcon, FolderOpen, Cloud, HardDrive, Database } from "lucide-react"

const driveLinks = [
  {
    id: 1,
    name: "Google Photos",
    description: "Complete photo collection",
    icon: ImageIcon,
    url: "#",
    color: "from-pink-500 to-rose-500",
  },
  {
    id: 2,
    name: "Google Drive",
    description: "Photos & Videos archive",
    icon: FolderOpen,
    url: "#",
    color: "from-rose-500 to-pink-600",
  },
  {
    id: 3,
    name: "Dropbox",
    description: "High-quality media files",
    icon: Cloud,
    url: "#",
    color: "from-pink-600 to-rose-600",
  },
  {
    id: 4,
    name: "Mega Drive",
    description: "Full HD content collection",
    icon: HardDrive,
    url: "#",
    color: "from-rose-600 to-pink-500",
  },
  {
    id: 5,
    name: "Terabox",
    description: "Extended video library",
    icon: Database,
    url: "#",
    color: "from-pink-500 to-rose-400",
  },
  {
    id: 6,
    name: "OneDrive",
    description: "Additional exclusive content",
    icon: FolderOpen,
    url: "#",
    color: "from-rose-400 to-pink-600",
  },
]

export function DriveLinks() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-pink-600 to-rose-500 bg-clip-text text-transparent">
            Direct Access Links
          </h2>
          <p className="text-lg text-muted-foreground">
            Access full collections of photos and videos from multiple cloud storage platforms
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {driveLinks.map((link) => {
            const Icon = link.icon
            return (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card rounded-2xl p-6 hover:scale-105 transition-transform duration-300 group"
              >
                <div className="flex flex-col items-center text-center gap-4">
                  <div className={`p-4 rounded-xl bg-gradient-to-br ${link.color} text-white`}>
                    <Icon className="h-8 w-8" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-pink-600 transition-colors">
                      {link.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">{link.description}</p>
                    <Button variant="ghost" className="glass-button px-4 py-2 rounded-xl text-sm font-semibold">
                      Open Collection
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
