import { NextResponse } from "next/server"
import fs from "fs"
import path from "path"

export async function GET() {
  try {
    const imagesDirectory = path.join(process.cwd(), "public", "images")

    // Check if directory exists
    if (!fs.existsSync(imagesDirectory)) {
      return NextResponse.json({ images: [] })
    }

    // Read all files from the images directory
    const files = fs.readdirSync(imagesDirectory)

    // Filter for image files and sort them
    const imageFiles = files
      .filter((file) => {
        const ext = path.extname(file).toLowerCase()
        return [".jpg", ".jpeg", ".png", ".gif", ".webp"].includes(ext)
      })
      .sort((a, b) => {
        // Extract numbers from filenames for proper sorting (1.jpg, 2.png, etc.)
        const numA = Number.parseInt(a.match(/\d+/)?.[0] || "0")
        const numB = Number.parseInt(b.match(/\d+/)?.[0] || "0")
        return numA - numB
      })
      .map((file, index) => ({
        id: index + 1,
        src: `/images/${file}`,
        alt: `Arpa Roy Photo ${index + 1}`,
      }))

    return NextResponse.json({ images: imageFiles })
  } catch (error) {
    console.error("Error reading images directory:", error)
    return NextResponse.json({ images: [] })
  }
}
