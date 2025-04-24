"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { BedDouble, MapPin, Maximize2, Bath, ArrowRight } from "lucide-react"
import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

// Mock data for properties on promo
const promoProperties = [
  {
    id: 1,
    title: "Luxury Apartment in Ikoyi",
    location: "Ikoyi, Lagos",
    price: "₦120,000,000",
    discount: "10% OFF",
    type: "residential",
    bedrooms: 3,
    bathrooms: 3,
    size: "250 sqm",
    image: "/residential01.jpg",
  },
  {
    id: 2,
    title: "Modern Office Space",
    location: "Victoria Island, Lagos",
    price: "₦85,000,000",
    discount: "15% OFF",
    type: "commercial",
    size: "350 sqm",
    image: "/commercial02.jpg",
  },
  {
    id: 3,
    title: "Waterfront Villa",
    location: "Banana Island, Lagos",
    price: "₦450,000,000",
    discount: "5% OFF",
    type: "residential",
    bedrooms: 5,
    bathrooms: 6,
    size: "600 sqm",
    image: "/residential04.jpg",
  },
  {
    id: 4,
    title: "Development Land",
    location: "Lekki, Lagos",
    price: "₦75,000,000",
    discount: "8% OFF",
    type: "land",
    size: "1000 sqm",
    image: "/land01.jpg",
  },
  {
    id: 5,
    title: "Penthouse Apartment",
    location: "Maitama, Abuja",
    price: "₦180,000,000",
    discount: "12% OFF",
    type: "residential",
    bedrooms: 4,
    bathrooms: 4,
    size: "350 sqm",
    image: "/residential03.jpg",
  },
]

export function PropertiesOnPromo() {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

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
          duration: 0.5,
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 80%",
            once: true
          },
        },
      )

      // Cards animation - staggered
      gsap.fromTo(
        ".promo-card",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 75%",
            once: true
          },
        },
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-16 md:py-24">
      <div className="mx-auto max-w-[1400px] px-4">
        <div ref={headingRef} className="mb-12 text-center">
          <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary">Hot Deals</div>
          <h2 className="mt-4 font-outfit text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Properties On Promo
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Limited-time offers on premium properties with special discounts
          </p>
        </div>

        <div ref={cardsRef} className="grid grid-cols-12 gap-4">
          {/* Large featured property */}
          <div className="promo-card col-span-12 md:col-span-8">
            <Card className="group relative h-full overflow-hidden rounded-3xl border-none shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl">
              <div className="relative h-full">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <Image
                    src={promoProperties[0].image || "/placeholder.svg"}
                    alt={promoProperties[0].title}
                    width={800}
                    height={600}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                    placeholder="blur"
                    blurDataURL={property.placeholder}
                  />
                </div>
                <Badge className="absolute left-4 top-4" variant="secondary">
                  {promoProperties[0].type === "residential"
                    ? "Residential"
                    : promoProperties[0].type === "commercial"
                      ? "Commercial"
                      : "Land"}
                </Badge>
                <Badge className="absolute right-4 top-4 bg-primary text-primary-foreground">
                  {promoProperties[0].discount}
                </Badge>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
                  <h3 className="font-outfit text-2xl font-semibold">{promoProperties[0].title}</h3>
                  <div className="mt-1 flex items-center text-white/80">
                    <MapPin className="mr-1 h-4 w-4" />
                    <span className="text-sm">{promoProperties[0].location}</span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-4 text-sm text-white/80">
                    {promoProperties[0].bedrooms && (
                      <div className="flex items-center">
                        <BedDouble className="mr-1 h-4 w-4" />
                        <span>{promoProperties[0].bedrooms} Beds</span>
                      </div>
                    )}
                    {promoProperties[0].bathrooms && (
                      <div className="flex items-center">
                        <Bath className="mr-1 h-4 w-4" />
                        <span>{promoProperties[0].bathrooms} Baths</span>
                      </div>
                    )}
                    {promoProperties[0].size && (
                      <div className="flex items-center">
                        <Maximize2 className="mr-1 h-4 w-4" />
                        <span>{promoProperties[0].size}</span>
                      </div>
                    )}
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="font-outfit text-xl font-semibold">{promoProperties[0].price}</div>
                    <Link href={`/properties/${promoProperties[0].id}`}>
                      <Button variant="secondary" size="sm" className="group/btn">
                        View Details
                        <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Vertical stack of two properties */}
          <div className="col-span-12 flex flex-col gap-4 md:col-span-4">
            {promoProperties.slice(1, 3).map((property) => (
              <div key={property.id} className="promo-card flex-1">
                <Card className="group relative h-full overflow-hidden rounded-3xl border-none shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl">
                  <div className="relative h-full">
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
                      {property.type === "residential"
                        ? "Residential"
                        : property.type === "commercial"
                          ? "Commercial"
                          : "Land"}
                    </Badge>
                    <Badge className="absolute right-4 top-4 bg-primary text-primary-foreground">
                      {property.discount}
                    </Badge>
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-white">
                      <h3 className="font-outfit text-lg font-semibold">{property.title}</h3>
                      <div className="mt-1 flex items-center text-white/80">
                        <MapPin className="mr-1 h-3 w-3" />
                        <span className="text-xs">{property.location}</span>
                      </div>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="font-outfit text-sm font-semibold">{property.price}</div>
                        <Link href={`/properties/${property.id}`}>
                          <Button variant="secondary" size="sm" className="h-7 text-xs group/btn">
                            View
                            <ArrowRight className="ml-1 h-3 w-3 transition-transform group-hover/btn:translate-x-1" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>

          {/* Bottom row of two properties */}
          {promoProperties.slice(3, 5).map((property) => (
            <div key={property.id} className="promo-card col-span-12 md:col-span-6">
              <Card className="group relative overflow-hidden rounded-3xl border-none shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl">
                <div className="relative">
                  <div className="aspect-[16/9] w-full overflow-hidden">
                    <Image
                      src={property.image || "/placeholder.svg"}
                      alt={property.title}
                      width={800}
                      height={600}
                      className="h-full w-full object-cover transition-transform group-hover:scale-105"
                    />
                  </div>
                  <Badge className="absolute left-4 top-4" variant="secondary">
                    {property.type === "residential"
                      ? "Residential"
                      : property.type === "commercial"
                        ? "Commercial"
                        : "Land"}
                  </Badge>
                  <Badge className="absolute right-4 top-4 bg-primary text-primary-foreground">
                    {property.discount}
                  </Badge>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-white">
                    <h3 className="font-outfit text-xl font-semibold">{property.title}</h3>
                    <div className="mt-1 flex items-center text-white/80">
                      <MapPin className="mr-1 h-4 w-4" />
                      <span className="text-sm">{property.location}</span>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="font-outfit text-lg font-semibold">{property.price}</div>
                      <Link href={`/properties/${property.id}`}>
                        <Button variant="secondary" size="sm" className="group/btn">
                          View Details
                          <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/properties/promo">
            <Button size="lg" className="rounded-full font-outfit">
              View All Promo Properties
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
