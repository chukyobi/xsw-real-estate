"use client"

import Link from "next/link"
import Image from "next/image"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { useEffect, useRef } from "react"
import gsap from "gsap"
import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FaTwitter, FaLinkedinIn, FaYoutube } from "react-icons/fa"
import {
  FaHome,
  FaBuilding,
  FaMapMarkedAlt,
  FaChartLine,
  FaGraduationCap,
  FaTools,
  FaFileAlt,
  FaKey,
} from "react-icons/fa"

const CircularText = ({ word }: { word: string }) => {
  const radius = 24; // Adjust based on your needs
  const characters = word.split('');

  return (
    <span className="relative inline-block h-[50px] w-[50px] mx-1">
      <svg
        viewBox={`0 0 ${radius * 2} ${radius * 2}`}
        className="absolute h-full w-full"
      >
        <defs>
          <path
            id="circlePath"
            d={`M ${radius}, ${radius} m -${radius}, 0 a ${radius},${radius} 0 1,0 ${radius * 2},0 a ${radius},${radius} 0 1,0 -${radius * 2},0`}
          />
        </defs>
        <text>
          <textPath
            href="#circlePath"
            startOffset="50%"
            textAnchor="middle"
            fill="currentColor"
            className="font-bold"
            style={{ fontSize: '12px' }} // Adjust font size as needed
          >
            {word}
          </textPath>
        </text>
      </svg>
    </span>
  );
};


export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const bentoRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLDivElement>(null)
  const socialRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animation
      gsap.fromTo(textRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out" })

      // Social icons animation
      gsap.fromTo(
        socialRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.3, ease: "power2.out" },
      )

      // Bento grid animation with floating effect
      gsap.fromTo(
        ".bento-item",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, delay: 0.3, ease: "power2.out" },
      )

      // Add different floating animations to each bento item
      gsap.to(".bento-item:nth-child(1)", {
        y: -8,
        duration: 2.3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      })

      gsap.to(".bento-item:nth-child(2)", {
        y: 10,
        duration: 3.1,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 0.7,
      })

      gsap.to(".bento-item:nth-child(3)", {
        y: -12,
        duration: 2.7,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 0.2,
      })

      gsap.to(".bento-item:nth-child(4)", {
        y: 7,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1.1,
      })

      gsap.to(".bento-item:nth-child(5)", {
        y: -6,
        duration: 2.9,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 0.5,
      })

      gsap.to(".bento-item:nth-child(6)", {
        y: 9,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 0.9,
      })

      gsap.to(".bento-item:nth-child(7)", {
        y: -10,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 0.3,
      })

      gsap.to(".bento-item:nth-child(8)", {
        y: 8,
        duration: 3.7,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1.3,
      })

      // Images animation with subtle floating
      gsap.fromTo(
        ".hero-image",
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 1, delay: 0.2, ease: "power2.out" },
      )

      // Add subtle floating to images
      gsap.to(".hero-image:first-child", {
        y: -15,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 0.2,
      })

      gsap.to(".hero-image:last-child", {
        y: 15,
        duration: 4.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 0.7,
      })

      // Search box animation
      gsap.fromTo(
        searchRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, delay: 0.8, ease: "power3.out" },
      )
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={heroRef} style={{
      backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'20\' height=\'20\' viewBox=\'0 0 20 20\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Ccircle cx=\'10\' cy=\'10\' r=\'1\' fill=\'%23000000\' fill-opacity=\'0.2\'/%3E%3C/svg%3E")',
      backgroundSize: '20px 20px'
    }} className="relative w-full overflow-hidden bg-background py-12 md:py-20">
      <div className="mx-auto max-w-[1400px] px-6">
        <div ref={textRef} className="mx-auto mb-12 max-w-3xl text-center">
          <h1 className="font-outfit text-4xl font-bold sm:text-5xl md:text-6xl lg:text-7xl">
  Find Your <CircularText word="Dream" /> Property in Nigeria
</h1>
          <p className="mt-6 text-lg text-muted-foreground md:text-xl">
            Say goodbye to endless searches and confusion.
            <br />
            Run your property hunt the smart way with EstateNigeria.
          </p>

          <div ref={socialRef} className="mt-8 flex justify-center space-x-4">
            <Link href="https://twitter.com/estateNigeria" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="icon" className="rounded-full h-10 w-10">
                <FaTwitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </Button>
            </Link>
            <Link href="https://linkedin.com/company/estateNigeria" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="icon" className="rounded-full h-10 w-10">
                <FaLinkedinIn className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </Button>
            </Link>
            <Link href="https://youtube.com/estateNigeria" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="icon" className="rounded-full h-10 w-10">
                <FaYoutube className="h-5 w-5" />
                <span className="sr-only">YouTube</span>
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-8">
          {/* Left Image */}
          <div className="hero-image md:col-span-3">
            <div className="overflow-hidden rounded-3xl">
              <Image
                src="/hero01.jpg"
                alt="Luxury Property"
                width={400}
                height={600}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Bento Grid */}
          <div ref={bentoRef} className="md:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <Card className="bento-item overflow-hidden rounded-2xl border-none bg-primary/10 p-4 shadow-sm">
                <CardContent className="p-0">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-outfit text-sm font-semibold text-primary">Residential</h3>
                      <p className="mt-1 text-xs text-muted-foreground">Luxury homes and apartments</p>
                    </div>
                    <FaHome className="h-6 w-6 text-primary" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bento-item overflow-hidden rounded-2xl border-none bg-black p-4 text-white shadow-sm">
                <CardContent className="p-0">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-outfit text-sm font-semibold">Commercial</h3>
                      <p className="mt-1 text-xs text-white/70">Office spaces and retail</p>
                    </div>
                    <FaBuilding className="h-6 w-6 text-white" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bento-item overflow-hidden rounded-2xl border-none bg-green-900/20 p-4 shadow-sm">
                <CardContent className="p-0">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-outfit text-sm font-semibold text-green-800 dark:text-green-300">Land</h3>
                      <p className="mt-1 text-xs text-muted-foreground">Development plots</p>
                    </div>
                    <FaMapMarkedAlt className="h-6 w-6 text-green-800 dark:text-green-300" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bento-item overflow-hidden rounded-2xl border-none bg-amber-900/20 p-4 shadow-sm">
                <CardContent className="p-0">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-outfit text-sm font-semibold text-amber-800 dark:text-amber-300">Rental</h3>
                      <p className="mt-1 text-xs text-muted-foreground">Short & long term</p>
                    </div>
                    <FaKey className="h-6 w-6 text-amber-800 dark:text-amber-300" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bento-item col-span-2 overflow-hidden rounded-2xl border-none bg-muted p-4 shadow-sm">
                <CardContent className="p-0">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-outfit text-sm font-semibold">Benefits</h3>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Premium listings, verified properties, expert guidance
                      </p>
                    </div>
                    <FaChartLine className="h-6 w-6 text-primary" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bento-item overflow-hidden rounded-2xl border-none bg-white p-4 shadow-sm dark:bg-gray-800">
                <CardContent className="p-0">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-outfit text-sm font-semibold">Learning</h3>
                      <p className="mt-1 text-xs text-muted-foreground">Investment guides</p>
                    </div>
                    <FaGraduationCap className="h-6 w-6 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bento-item overflow-hidden rounded-2xl border-none bg-white p-4 shadow-sm dark:bg-gray-800">
                <CardContent className="p-0">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-outfit text-sm font-semibold">Customizable</h3>
                      <p className="mt-1 text-xs text-muted-foreground">Search filters</p>
                    </div>
                    <FaTools className="h-6 w-6 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bento-item col-span-2 overflow-hidden rounded-2xl border-none bg-white p-4 shadow-sm dark:bg-gray-800">
                <CardContent className="p-0">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-outfit text-sm font-semibold">Property Records</h3>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Comprehensive property history and documentation
                      </p>
                    </div>
                    <FaFileAlt className="h-6 w-6 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Right Image */}
          <div className="hero-image md:col-span-3">
            <div className="overflow-hidden rounded-3xl">
              <Image
                src="/hero02.jpg"
                alt="Modern Property"
                width={400}
                height={600}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Agent Banner */}
        <div className="mt-12 rounded-3xl bg-gradient-to-r from-primary/20 to-primary/5 p-6 shadow-md">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="mb-4 md:mb-0">
              <h3 className="font-outfit text-xl font-semibold">Join Our Agent Network</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Become an EstateNigeria agent and unlock unlimited earning potential with Nigeria's premier real estate
                platform
              </p>
            </div>
            <Link href="/auth/register">
              <Button className="rounded-full font-outfit">Become an Agent</Button>
            </Link>
          </div>
        </div>

        {/* Property Search */}
        <div ref={searchRef} className="mx-auto mt-12 max-w-4xl">
          <Card className="overflow-hidden rounded-2xl border-none shadow-md">
            <CardContent className="p-6">
              <div className="grid gap-4 md:grid-cols-4">
                <div className="space-y-2">
                  <label htmlFor="location" className="text-sm font-medium">
                    Location
                  </label>
                  <Select defaultValue="all">
                    <SelectTrigger id="location" className="rounded-xl">
                      <SelectValue placeholder="All Locations" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Locations</SelectItem>
                      <SelectItem value="lagos">Lagos</SelectItem>
                      <SelectItem value="abuja">Abuja</SelectItem>
                      <SelectItem value="port-harcourt">Port Harcourt</SelectItem>
                      <SelectItem value="ibadan">Ibadan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label htmlFor="property-type" className="text-sm font-medium">
                    Property Type
                  </label>
                  <Select defaultValue="all">
                    <SelectTrigger id="property-type" className="rounded-xl">
                      <SelectValue placeholder="All Types" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="apartment">Apartment</SelectItem>
                      <SelectItem value="house">House</SelectItem>
                      <SelectItem value="land">Land</SelectItem>
                      <SelectItem value="commercial">Commercial</SelectItem>
                      <SelectItem value="rental">Rental</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label htmlFor="price-range" className="text-sm font-medium">
                    Price Range
                  </label>
                  <Select defaultValue="all">
                    <SelectTrigger id="price-range" className="rounded-xl">
                      <SelectValue placeholder="Any Price" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Any Price</SelectItem>
                      <SelectItem value="0-10m">₦0 - ₦10M</SelectItem>
                      <SelectItem value="10m-50m">₦10M - ₦50M</SelectItem>
                      <SelectItem value="50m-100m">₦50M - ₦100M</SelectItem>
                      <SelectItem value="100m+">₦100M+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-end">
                  <Button className="w-full h-10 rounded-xl font-outfit">
                    <Search className="mr-2 h-4 w-4" />
                    Search
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

// For backward compatibility
export const LandingHero = Hero
