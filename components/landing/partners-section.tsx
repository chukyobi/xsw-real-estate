"use client"

import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

// Mock data for partners
const partners = [
  {
    id: 1,
    name: "Nigerian Bank PLC",
    logo: "/placeholder-logo.svg",
  },
  {
    id: 2,
    name: "Construction Company Ltd",
    logo: "/placeholder-logo.svg",
  },
  {
    id: 3,
    name: "Insurance Group",
    logo: "/placeholder-logo.svg",
  },
  {
    id: 4,
    name: "Property Developers",
    logo: "/placeholder-logo.svg",
  },
  {
    id: 5,
    name: "Investment Partners",
    logo: "/placeholder-logo.svg",
  },
  {
    id: 6,
    name: "Architecture Firm",
    logo: "/placeholder-logo.svg",
  },
]

export function PartnersSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const partnersRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(
        headingRef.current,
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

      // Partners card animation
      gsap.fromTo(
        partnersRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.2,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        },
      )

      // Individual partner logos animation
      gsap.fromTo(
        ".partner-logo",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          delay: 0.4,
          scrollTrigger: {
            trigger: partnersRef.current,
            start: "top 80%",
          },
        },
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-16 md:py-24">
      <div className="container">
        <div ref={headingRef} className="mb-12 text-center">
          <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary">Our Partners</div>
          <h2 className="mt-4 font-outfit text-3xl font-bold tracking-tight sm:text-4xl">
            Trusted by Industry Leaders
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-lg">
            We collaborate with leading organizations to deliver exceptional real estate solutions
          </p>
        </div>

        <Card ref={partnersRef} className="border-dashed shadow-sm">
          <CardContent className="p-6">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
              {partners.map((partner) => (
                <div key={partner.id} className="partner-logo flex items-center justify-center py-4">
                  <Image
                    src={partner.logo || "/placeholder.svg"}
                    alt={partner.name}
                    width={120}
                    height={60}
                    className="max-h-12 w-auto opacity-70 transition-opacity hover:opacity-100"
                  />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
