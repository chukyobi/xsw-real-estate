"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

export function CtaSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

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

      // Button animation
      gsap.fromTo(
        ".cta-button",
        { opacity: 0, y: 20, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.15,
          delay: 0.3,
          ease: "back.out(1.5)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        },
      )

      // Floating elements animation
      gsap.to(".floating-element", {
        y: -15,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.2,
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-16 md:py-24">
      <div className="container">
        <div
          ref={contentRef}
          className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-r from-primary to-primary/80 p-8 md:p-12 relative overflow-hidden"
        >
          {/* Floating decorative elements */}
          <div className="absolute top-10 left-10 h-20 w-20 rounded-full bg-white/10 floating-element"></div>
          <div className="absolute bottom-10 right-10 h-16 w-16 rounded-full bg-white/10 floating-element"></div>
          <div className="absolute top-1/2 right-20 h-12 w-12 rounded-full bg-white/10 floating-element"></div>
          <div className="absolute bottom-20 left-20 h-24 w-24 rounded-full bg-white/10 floating-element"></div>

          <div className="relative z-10 mx-auto max-w-3xl text-center text-primary-foreground">
            <h2 className="font-outfit text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Ready to Find Your Dream Property?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-primary-foreground/90 md:text-lg">
              Whether you're looking to buy, sell, or invest in Nigerian real estate, our team of experts is here to
              help you every step of the way.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/properties">
                <Button size="lg" variant="secondary" className="cta-button h-12 px-8 font-outfit">
                  Browse Properties
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="cta-button h-12 border-primary-foreground/20 px-8 font-outfit text-primary-foreground hover:bg-primary-foreground/10"
                >
                  Contact an Agent
                </Button>
              </Link>
            </div>
            <div className="mt-8">
              <p className="text-sm text-primary-foreground/80">
                Interested in becoming an agent?{" "}
                <Link href="/agent/auth/register" className="underline underline-offset-4 font-medium">
                  Join our team
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
