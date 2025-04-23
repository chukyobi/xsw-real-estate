"use client"

import type React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Building2, Users, Award, Home } from "lucide-react"
import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

export function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)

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

      // Stats cards animation
      gsap.fromTo(
        ".stat-card",
        { opacity: 0, y: 40, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "back.out(1.5)",
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 75%",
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
          <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary">Our Achievements</div>
          <h2 className="mt-4 font-outfit text-3xl font-bold tracking-tight sm:text-4xl">EstateNigeria in Numbers</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-lg">
            Our track record speaks for itself - here's what we've accomplished over the years
          </p>
        </div>

        <div ref={statsRef} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            icon={<Building2 className="h-10 w-10" />}
            value="500+"
            label="Properties Sold"
            description="Across residential, commercial, and land categories"
          />
          <StatCard
            icon={<Users className="h-10 w-10" />}
            value="1,000+"
            label="Satisfied Clients"
            description="From first-time buyers to seasoned investors"
          />
          <StatCard
            icon={<Award className="h-10 w-10" />}
            value="15+"
            label="Years of Experience"
            description="Providing exceptional real estate services"
          />
          <StatCard
            icon={<Home className="h-10 w-10" />}
            value="₦50B+"
            label="Property Value"
            description="Total value of properties sold"
          />
        </div>
      </div>
    </section>
  )
}

function StatCard({
  icon,
  value,
  label,
  description,
}: {
  icon: React.ReactNode
  value: string
  label: string
  description: string
}) {
  return (
    <Card className="stat-card overflow-hidden border-none shadow-md">
      <CardContent className="flex flex-col items-center p-6 text-center">
        <div className="text-primary">{icon}</div>
        <h3 className="mt-4 font-outfit text-3xl font-bold">{value}</h3>
        <p className="font-outfit font-medium">{label}</p>
        <p className="mt-2 text-sm text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  )
}
