"use client"

import { Play, X } from "lucide-react"
import { useState, useEffect } from "react"

interface VideoType {
  id: number
  src: string
  title: string
}

export function VideoGallery() {
  const [selectedVideo, setSelectedVideo] = useState<number | null>(null)
  const [videos, setVideos] = useState<VideoType[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadVideos() {
      try {
        const response = await fetch("/api/videos")
        const data = await response.json()
        setVideos(data.videos)
      } catch (error) {
        console.error("Error loading videos:", error)
      } finally {
        setLoading(false)
      }
    }
    loadVideos()
  }, [])

  return (
    <section id="videos" className="py-20 px-4 bg-gradient-to-b from-transparent to-pink-50/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-pink-600 to-rose-500 bg-clip-text text-transparent">
            Video Gallery
          </h2>
          <p className="text-lg text-muted-foreground">Watch exclusive video content and behind-the-scenes footage</p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground">Loading videos...</p>
          </div>
        ) : videos.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground">No videos found. Add videos to the public/videos/ folder.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map((video) => (
              <div
                key={video.id}
                className="glass-card rounded-2xl overflow-hidden group cursor-pointer hover:scale-105 transition-transform duration-300"
                onClick={() => setSelectedVideo(video.id)}
              >
                <div className="relative aspect-video">
                  <video src={video.src} className="w-full h-full object-cover" preload="metadata" />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                    <div className="glass-button rounded-full p-6 group-hover:scale-110 transition-transform">
                      <Play className="h-8 w-8 text-white fill-white" />
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-lg text-foreground">{video.title}</h3>
                </div>
              </div>
            ))}
          </div>
        )}

        {selectedVideo && (
          <div
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedVideo(null)}
          >
            <button
              className="absolute top-4 right-4 glass-button p-3 rounded-full z-10"
              onClick={() => setSelectedVideo(null)}
            >
              <X className="h-6 w-6 text-white" />
            </button>
            <div className="relative max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
              <video
                src={videos.find((vid) => vid.id === selectedVideo)?.src}
                controls
                autoPlay
                className="w-full rounded-2xl"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
