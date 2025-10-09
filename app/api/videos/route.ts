import { NextResponse } from "next/server"
import fs from "fs"
import path from "path"

export async function GET() {
  try {
    const videosDirectory = path.join(process.cwd(), "public", "videos")

    // Check if directory exists
    if (!fs.existsSync(videosDirectory)) {
      return NextResponse.json({ videos: [] })
    }

    // Read all files from the videos directory
    const files = fs.readdirSync(videosDirectory)

    // Filter for video files and sort them
    const videoFiles = files
      .filter((file) => {
        const ext = path.extname(file).toLowerCase()
        return [".mp4", ".webm", ".mov", ".avi"].includes(ext)
      })
      .sort((a, b) => {
        // Extract numbers from filenames for proper sorting (1.mp4, 2.mp4, etc.)
        const numA = Number.parseInt(a.match(/\d+/)?.[0] || "0")
        const numB = Number.parseInt(b.match(/\d+/)?.[0] || "0")
        return numA - numB
      })
      .map((file, index) => ({
        id: index + 1,
        src: `/videos/${file}`,
        title: `Video ${index + 1}`,
      }))

    return NextResponse.json({ videos: videoFiles })
  } catch (error) {
    console.error("Error reading videos directory:", error)
    return NextResponse.json({ videos: [] })
  }
}
