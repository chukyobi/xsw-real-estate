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

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger)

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
    placeholder: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600'%3E%3Crect width='800' height='600' fill='%23e5e7eb'/%3E%3C/svg%3E"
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
    placeholder: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600'%3E%3Crect width='800' height='600' fill='%23e5e7eb'/%3E%3C/svg%3E"
  },
  // ... other properties with placeholder added
]

export function PropertiesOnPromo() {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Preload images before animations start
      const loadImages = () => {
        promoProperties.forEach(property => {
          const img = new Image()
          img.src = property.image
        })
      }

      loadImages()

      // Heading animation
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 80%",
            once: true
          },
        }
      )

      // Cards animation - optimized with will-change
      gsap.fromTo(
        ".promo-card",
        {
          opacity: 0,
          y: 50,
          willChange: "opacity, transform" // Hint browser for optimization
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6, // Reduced duration
          stagger: 0.1, // Reduced stagger
          ease: "power2.out",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 75%",
            once: true,
            markers: false // Remove in production
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  // Property card component for reusability
  const PropertyCard = ({ property, size = 'large' }: { property: typeof promoProperties[0], size?: 'large' | 'medium' | 'small' }) => {
    const isLarge = size === 'large'
    const isMedium = size === 'medium'
    
    return (
      <Card className="group relative h-full overflow-hidden rounded-3xl border-none shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl">
        <div className="relative h-full">
          <div className={`${isLarge ? 'aspect-[16/9]' : isMedium ? 'aspect-[16/9]' : 'aspect-[4/3]'} w-full overflow-hidden`}>
            <Image
              src={property.image}
              alt={property.title}
              width={isLarge ? 800 : isMedium ? 600 : 400}
              height={isLarge ? 600 : isMedium ? 450 : 300}
              className="h-full w-full object-cover transition-transform group-hover:scale-105"
              placeholder="blur"
              blurDataURL={property.placeholder}
              priority={isLarge} // Only prioritize large image
              loading={isLarge ? "eager" : "lazy"}
            />
          </div>
          <Badge className="absolute left-4 top-4" variant="secondary">
            {property.type === "residential" ? "Residential" : 
             property.type === "commercial" ? "Commercial" : "Land"}
          </Badge>
          <Badge className="absolute right-4 top-4 bg-primary text-primary-foreground">
            {property.discount}
          </Badge>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-white">
            <h3 className={`font-outfit ${isLarge ? 'text-2xl' : isMedium ? 'text-xl' : 'text-lg'} font-semibold`}>
              {property.title}
            </h3>
            <div className="mt-1 flex items-center text-white/80">
              <MapPin className={`mr-1 ${isLarge ? 'h-4 w-4' : 'h-3 w-3'}`} />
              <span className={isLarge ? 'text-sm' : 'text-xs'}>{property.location}</span>
            </div>
            {(property.bedrooms || property.bathrooms || property.size) && (
              <div className={`mt-2 flex flex-wrap gap-2 ${isLarge ? 'text-sm' : 'text-xs'} text-white/80`}>
                {property.bedrooms && (
                  <div className="flex items-center">
                    <BedDouble className="mr-1 h-3 w-3" />
                    <span>{property.bedrooms} Beds</span>
                  </div>
                )}
                {property.bathrooms && (
                  <div className="flex items-center">
                    <Bath className="mr-1 h-3 w-3" />
                    <span>{property.bathrooms} Baths</span>
                  </div>
                )}
                {property.size && (
                  <div className="flex items-center">
                    <Maximize2 className="mr-1 h-3 w-3" />
                    <span>{property.size}</span>
                  </div>
                )}
              </div>
            )}
            <div className={`mt-2 flex items-center justify-between ${isLarge ? 'mt-4' : ''}`}>
              <div className={`font-outfit ${isLarge ? 'text-xl' : isMedium ? 'text-lg' : 'text-sm'} font-semibold`}>
                {property.price}
              </div>
              <Link href={`/properties/${property.id}`}>
                <Button 
                  variant="secondary" 
                  size={isLarge ? "sm" : "xs"}
                  className={`group/btn ${isLarge ? '' : 'h-7'}`}
                >
                  {isLarge ? 'View Details' : 'View'}
                  <ArrowRight className={`ml-1 transition-transform group-hover/btn:translate-x-1 ${
                    isLarge ? 'h-4 w-4' : 'h-3 w-3'
                  }`} />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Card>
    )
  }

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
            <PropertyCard property={promoProperties[0]} size="large" />
          </div>

          {/* Vertical stack of two properties */}
          <div className="col-span-12 flex flex-col gap-4 md:col-span-4">
            {promoProperties.slice(1, 3).map((property) => (
              <div key={property.id} className="promo-card flex-1">
                <PropertyCard property={property} size="small" />
              </div>
            ))}
          </div>

          {/* Bottom row of two properties */}
          {promoProperties.slice(3, 5).map((property) => (
            <div key={property.id} className="promo-card col-span-12 md:col-span-6">
              <PropertyCard property={property} size="medium" />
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
