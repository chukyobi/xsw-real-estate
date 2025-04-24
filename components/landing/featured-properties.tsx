"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BedDouble, MapPin, Maximize2, Bath } from "lucide-react"
import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

// Mock data for featured properties
const featuredProperties = [
  {
    id: 1,
    title: "Luxury Apartment in Ikoyi",
    location: "Ikoyi, Lagos",
    price: "₦120,000,000",
    type: "residential",
    bedrooms: 3,
    bathrooms: 3,
    size: "250 sqm",
    image: "/residential02.jpg?height=600&width=800",
    featured: true,
  },
  {
    id: 2,
    title: "Modern Office Space",
    location: "Victoria Island, Lagos",
    price: "₦85,000,000",
    type: "commercial",
    size: "350 sqm",
    image: "/commercial01.jpg?height=600&width=800",
    featured: true,
  },
  {
    id: 3,
    title: "Waterfront Villa",
    location: "Banana Island, Lagos",
    price: "₦450,000,000",
    type: "residential",
    bedrooms: 5,
    bathrooms: 6,
    size: "600 sqm",
    image: "/residential03.jpg?height=600&width=800",
    featured: true,
  },
  {
    id: 4,
    title: "Development Land",
    location: "Lekki, Lagos",
    price: "₦75,000,000",
    type: "land",
    size: "1000 sqm",
    image: "/land02.jpg?height=600&width=800",
    featured: true,
  },
  {
    id: 5,
    title: "Penthouse Apartment",
    location: "Maitama, Abuja",
    price: "₦180,000,000",
    type: "residential",
    bedrooms: 4,
    bathrooms: 4,
    size: "350 sqm",
    image: "/residential05.jpg?height=600&width=800",
    featured: true,
  },
  {
    id: 6,
    title: "Retail Space",
    location: "Wuse, Abuja",
    price: "₦65,000,000",
    type: "commercial",
    size: "200 sqm",
    image: "/commercial03.jpg?height=600&width=800",
    featured: true,
  },
]

export function FeaturedProperties() {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const tabsRef = useRef<HTMLDivElement>(null)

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

      // Tabs animation
      gsap.fromTo(
        tabsRef.current,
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

      // Property cards animation
      gsap.fromTo(
        ".property-card",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          delay: 0.4,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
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
          <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary">
            Featured Properties
          </div>
          <h2 className="mt-4 font-outfit text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Discover Our Premium Listings
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Explore our handpicked selection of premium properties across Nigeria
          </p>
        </div>

        <div ref={tabsRef}>
          <Tabs defaultValue="all" className="w-full">
            <div className="mb-8 flex justify-center">
              <TabsList className="font-outfit">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="residential">Residential</TabsTrigger>
                <TabsTrigger value="commercial">Commercial</TabsTrigger>
                <TabsTrigger value="land">Land</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="all" className="mt-0">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {featuredProperties.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="residential" className="mt-0">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {featuredProperties
                  .filter((p) => p.type === "residential")
                  .map((property) => (
                    <PropertyCard key={property.id} property={property} />
                  ))}
              </div>
            </TabsContent>

            <TabsContent value="commercial" className="mt-0">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {featuredProperties
                  .filter((p) => p.type === "commercial")
                  .map((property) => (
                    <PropertyCard key={property.id} property={property} />
                  ))}
              </div>
            </TabsContent>

            <TabsContent value="land" className="mt-0">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {featuredProperties
                  .filter((p) => p.type === "land")
                  .map((property) => (
                    <PropertyCard key={property.id} property={property} />
                  ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <div className="mt-12 text-center">
          <Link href="/properties">
            <Button size="lg" className="font-outfit">
              View All Properties
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}

function PropertyCard({ property }: { property: any }) {
  return (
    <Card className="property-card group overflow-hidden transition-all hover:shadow-md">
      <div className="relative">
        <div className="aspect-[4/3] w-full overflow-hidden">
          <Image
            src={property.image || "/placeholder.svg"}
            alt={property.title}
            width={800}
            height={600}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
          />
        </div>
        <Badge className="absolute left-4 top-4" variant="secondary">
          {property.type === "residential" ? "Residential" : property.type === "commercial" ? "Commercial" : "Land"}
        </Badge>
      </div>
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-outfit text-xl font-semibold">{property.title}</h3>
            <div className="mt-1 flex items-center text-muted-foreground">
              <MapPin className="mr-1 h-4 w-4" />
              <span className="text-sm">{property.location}</span>
            </div>
          </div>
          <div className="text-right font-outfit font-semibold text-primary">{property.price}</div>
        </div>
      </CardHeader>
      <CardContent className="pb-4">
        <div className="flex flex-wrap gap-4 text-sm">
          {property.bedrooms && (
            <div className="flex items-center">
              <BedDouble className="mr-1 h-4 w-4 text-muted-foreground" />
              <span>{property.bedrooms} Beds</span>
            </div>
          )}
          {property.bathrooms && (
            <div className="flex items-center">
              <Bath className="mr-1 h-4 w-4 text-muted-foreground" />
              <span>{property.bathrooms} Baths</span>
            </div>
          )}
          {property.size && (
            <div className="flex items-center">
              <Maximize2 className="mr-1 h-4 w-4 text-muted-foreground" />
              <span>{property.size}</span>
            </div>
          )}
        </div>
      </CardContent>
      <CardFooter>
        <Link href={`/properties/${property.id}`} className="w-full">
          <Button variant="outline" className="w-full font-outfit">
            View Details
          </Button>
        </Link>
      </CardFooter>
    </Card>
  )
}
