"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CheckCircle2 } from "lucide-react"
import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      // Image animation
      gsap.fromTo(
        imageRef.current,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        },
      )

      // Content animation
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power2.out",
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
      <div className="container">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div ref={imageRef} className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="/placeholder.svg?height=800&width=1000"
                alt="About EstateNigeria"
                width={1000}
                height={800}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden md:block">
              <div className="rounded-xl bg-primary p-6 text-primary-foreground shadow-lg">
                <p className="font-outfit text-2xl font-bold">15+</p>
                <p className="text-sm">Years of Excellence</p>
              </div>
            </div>
          </div>

          <div ref={contentRef}>
            <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary">About Us</div>
            <h2 className="mt-4 font-outfit text-3xl font-bold tracking-tight sm:text-4xl">
              Nigeria's Premier Real Estate Company
            </h2>
            <p className="mt-4 text-muted-foreground">
              Founded in 2008, EstateNigeria has grown to become one of Nigeria's most trusted real estate companies. We
              specialize in residential, commercial, and land properties across Nigeria's major cities.
            </p>
            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="mt-1 h-5 w-5 text-primary" />
                <div>
                  <h3 className="font-outfit font-medium">Unparalleled Expertise</h3>
                  <p className="text-sm text-muted-foreground">
                    Our team of experienced professionals brings deep market knowledge to every transaction.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="mt-1 h-5 w-5 text-primary" />
                <div>
                  <h3 className="font-outfit font-medium">Premium Property Portfolio</h3>
                  <p className="text-sm text-muted-foreground">
                    We curate only the finest properties that meet our strict quality standards.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="mt-1 h-5 w-5 text-primary" />
                <div>
                  <h3 className="font-outfit font-medium">Client-Centered Approach</h3>
                  <p className="text-sm text-muted-foreground">
                    We prioritize understanding your unique needs to deliver personalized solutions.
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-8">
              <Link href="/about">
                <Button className="font-outfit">Learn More About Us</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
