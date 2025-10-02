"use client"

import { Play } from "lucide-react"
import { useState, useRef } from "react"

export function VideoSection() {
  const [isPlaying, setIsPlaying] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  const handlePlayClick = async () => {
    if (videoRef.current) {
      try {
        await videoRef.current.play()
        setIsPlaying(true)
      } catch (error) {
        console.log("[v0] Video play interrupted:", error)
      }
    }
  }

  return (
    <section className="py-12 md:py-20 bg-muted/30">
      <div className="container px-4">
        <div className="max-w-4xl mx-auto text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-4xl font-bold mb-3 md:mb-4 text-balance">Experience Our Authentic Flavors</h2>
          <p className="text-base md:text-lg text-muted-foreground text-pretty">
            Watch how we craft our premium products with traditional methods and the finest ingredients
          </p>
        </div>

        <div className="max-w-3xl md:max-w-4xl mx-auto">
          <div className="relative aspect-video rounded-lg overflow-hidden bg-black shadow-2xl">
            <video
              ref={videoRef}
              className="w-full h-full object-cover"
              controls
              poster="/artisanal-food-products-being-prepared-in-kitchen.jpg"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            >
              <source src="/placeholder-video.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            {!isPlaying && (
              <button
                onClick={handlePlayClick}
                className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/40 transition-colors group"
                aria-label="Play video"
              >
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-primary flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                  <Play className="w-6 h-6 md:w-8 md:h-8 text-primary-foreground ml-1" fill="currentColor" />
                </div>
              </button>
            )}
          </div>

          <div className="mt-6 md:mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 text-center">
            <div>
              <h3 className="font-semibold text-base md:text-lg mb-1 md:mb-2">Traditional Methods</h3>
              <p className="text-xs md:text-sm text-muted-foreground">
                Time-honored recipes passed down through generations
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-base md:text-lg mb-1 md:mb-2">Premium Ingredients</h3>
              <p className="text-xs md:text-sm text-muted-foreground">
                Only the finest, hand-selected ingredients in every batch
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-base md:text-lg mb-1 md:mb-2">Handcrafted Quality</h3>
              <p className="text-xs md:text-sm text-muted-foreground">
                Each product is carefully prepared with attention to detail
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
