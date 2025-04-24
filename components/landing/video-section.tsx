"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { FaPlay } from "react-icons/fa"

export function VideoSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      // Content animation
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        },
      )

      // Video container animation
      gsap.fromTo(
        videoRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          delay: 0.2,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        },
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-16 md:py-24">
      <div className="mx-auto max-w-[1400px] px-4">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 items-center">
          <div ref={contentRef} className="space-y-6">
            <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary">Featured Video</div>
            <h2 className="font-outfit text-3xl font-bold tracking-tight sm:text-4xl">Experience Luxury Living</h2>
            <p className="text-muted-foreground">
              Take a virtual tour of our most exclusive properties and discover the EstateNigeria difference. Our video
              showcases the premium quality and attention to detail that sets our properties apart.
            </p>
            <p className="text-muted-foreground">
              From breathtaking views to state-of-the-art amenities, see why our properties are the most sought-after in
              Nigeria's luxury real estate market.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/properties/featured">
                <Button className="rounded-full font-outfit">Browse Featured Properties</Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" className="rounded-full font-outfit">
                  Schedule a Viewing
                </Button>
              </Link>
            </div>
          </div>

          <div ref={videoRef} className="relative">
            <Card className="overflow-hidden rounded-3xl border-none shadow-xl">
              <CardContent className="p-0">
                <div className="aspect-video w-full relative">
                  {/* Optimized YouTube embed */}
                  <iframe
                    className="absolute top-0 left-0 w-full h-full"
                    src="https://www.youtube.com/embed/M1lQLCsBL0g?si=MC6TgdDNNznRNF3H"
                    title="YouTube video player"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                  {/* Play button overlay */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="rounded-full bg-primary/20 p-4 backdrop-blur-sm">
                      <FaPlay className="h-12 w-12 text-white" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
