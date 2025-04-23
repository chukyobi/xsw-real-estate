"use client"

import { MainNavigation } from "@/components/navigation/main-navigation"
import { MainFooter } from "@/components/navigation/main-footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"
import Image from "next/image"
import { Search, Calendar, User, ArrowRight, Clock } from "lucide-react"
import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

// Mock data for blog posts
const blogPosts = [
  {
    id: 1,
    title: "Top 10 Neighborhoods to Invest in Lagos in 2023",
    excerpt:
      "Discover the most promising neighborhoods in Lagos for real estate investment, with insights on property appreciation and rental yields.",
    image: "/blog-lagos-investment.jpg",
    category: "Investment",
    author: "Oluwaseun Adeyemi",
    date: "June 15, 2023",
    readTime: "8 min read",
    featured: true,
  },
  {
    id: 2,
    title: "How to Navigate Property Documentation in Nigeria",
    excerpt:
      "A comprehensive guide to understanding and processing property documentation in Nigeria, including C of O, Governor's Consent, and more.",
    image: "/blog-documentation.jpg",
    category: "Legal",
    author: "Chioma Okonkwo",
    date: "May 28, 2023",
    readTime: "12 min read",
    featured: true,
  },
  {
    id: 3,
    title: "The Rise of Luxury Real Estate in Abuja",
    excerpt:
      "Exploring the growing luxury real estate market in Abuja and what's driving the demand for high-end properties in Nigeria's capital.",
    image: "/blog-abuja-luxury.jpg",
    category: "Market Trends",
    author: "Ibrahim Bello",
    date: "April 10, 2023",
    readTime: "10 min read",
    featured: false,
  },
  {
    id: 4,
    title: "5 Home Renovation Tips to Increase Property Value",
    excerpt:
      "Learn which renovations give you the best return on investment when selling your property in the Nigerian real estate market.",
    image: "/blog-renovation.jpg",
    category: "Home Improvement",
    author: "Amara Nwosu",
    date: "March 22, 2023",
    readTime: "7 min read",
    featured: false,
  },
  {
    id: 5,
    title: "Understanding Mortgage Options in Nigeria",
    excerpt:
      "A detailed breakdown of mortgage options available to Nigerian homebuyers, including rates, terms, and qualification requirements.",
    image: "/blog-mortgage.jpg",
    category: "Finance",
    author: "Oluwaseun Adeyemi",
    date: "February 15, 2023",
    readTime: "11 min read",
    featured: false,
  },
  {
    id: 6,
    title: "Commercial Real Estate Trends in Port Harcourt",
    excerpt:
      "Analysis of the commercial real estate market in Port Harcourt, highlighting opportunities for investors and businesses.",
    image: "/blog-port-harcourt.jpg",
    category: "Commercial",
    author: "Ngozi Okafor",
    date: "January 30, 2023",
    readTime: "9 min read",
    featured: false,
  },
]

// Categories for filtering
const categories = ["All", "Investment", "Legal", "Market Trends", "Home Improvement", "Finance", "Commercial"]

export default function BlogPage() {
  const pageRef = useRef<HTMLDivElement>(null)
  const featuredRef = useRef<HTMLDivElement>(null)
  const postsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      // Hero animation
      gsap.fromTo(".blog-hero", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" })

      // Featured posts animation
      gsap.fromTo(
        ".featured-post",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          delay: 0.3,
          ease: "power2.out",
          scrollTrigger: {
            trigger: featuredRef.current,
            start: "top 80%",
          },
        },
      )

      // Regular posts animation
      gsap.fromTo(
        ".blog-post",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: postsRef.current,
            start: "top 80%",
          },
        },
      )
    }, pageRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={pageRef} className="flex min-h-screen flex-col">
      <MainNavigation />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="blog-hero relative bg-muted/30 py-16 md:py-24">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-primary/10 blur-3xl"></div>
            <div className="absolute -bottom-10 -left-10 h-64 w-64 rounded-full bg-primary/10 blur-3xl"></div>
          </div>
          <div className="container relative">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="font-outfit text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
                EstateNigeria Blog
              </h1>
              <p className="mt-6 text-lg text-muted-foreground">
                Insights, tips, and trends in Nigerian real estate to help you make informed decisions
              </p>

              <div className="mt-8 flex justify-center">
                <div className="relative w-full max-w-md">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input placeholder="Search articles..." className="w-full rounded-full pl-10 pr-4" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Posts */}
        <section ref={featuredRef} className="py-16">
          <div className="container">
            <h2 className="mb-8 font-outfit text-3xl font-bold tracking-tight">Featured Articles</h2>

            <div className="grid gap-8 md:grid-cols-2">
              {blogPosts
                .filter((post) => post.featured)
                .map((post) => (
                  <div key={post.id} className="featured-post group relative overflow-hidden rounded-3xl shadow-lg">
                    <div className="aspect-[16/9] w-full overflow-hidden">
                      <Image
                        src={post.image || "/placeholder.svg"}
                        alt={post.title}
                        width={800}
                        height={450}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 flex flex-col justify-end text-white">
                      <Badge className="mb-2 w-fit bg-primary text-primary-foreground">{post.category}</Badge>
                      <h3 className="font-outfit text-2xl font-bold">{post.title}</h3>
                      <p className="mt-2 line-clamp-2 text-white/80">{post.excerpt}</p>
                      <div className="mt-4 flex items-center text-sm text-white/70">
                        <User className="mr-1 h-4 w-4" />
                        <span>{post.author}</span>
                        <span className="mx-2">•</span>
                        <Calendar className="mr-1 h-4 w-4" />
                        <span>{post.date}</span>
                        <span className="mx-2">•</span>
                        <Clock className="mr-1 h-4 w-4" />
                        <span>{post.readTime}</span>
                      </div>
                      <Link href={`/blog/${post.id}`}>
                        <Button className="mt-4 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30">
                          Read Article
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </section>

        {/* All Blog Posts */}
        <section ref={postsRef} className="bg-muted/30 py-16">
          <div className="container">
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <h2 className="font-outfit text-3xl font-bold tracking-tight">Latest Articles</h2>
              <Tabs defaultValue="All" className="w-full md:w-auto">
                <TabsList className="flex w-full flex-wrap md:w-auto">
                  {categories.map((category) => (
                    <TabsTrigger key={category} value={category} className="flex-grow md:flex-grow-0">
                      {category}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {blogPosts.map((post) => (
                <Link key={post.id} href={`/blog/${post.id}`} className="blog-post group">
                  <div className="overflow-hidden rounded-3xl bg-background shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <div className="aspect-[16/9] w-full overflow-hidden">
                      <Image
                        src={post.image || "/placeholder.svg"}
                        alt={post.title}
                        width={600}
                        height={340}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="bg-primary/10 text-primary">
                          {post.category}
                        </Badge>
                        <div className="flex items-center text-xs text-muted-foreground">
                          <Clock className="mr-1 h-3 w-3" />
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                      <h3 className="mt-3 font-outfit text-xl font-semibold group-hover:text-primary">{post.title}</h3>
                      <p className="mt-2 line-clamp-2 text-muted-foreground">{post.excerpt}</p>
                      <div className="mt-4 flex items-center text-sm text-muted-foreground">
                        <User className="mr-1 h-4 w-4" />
                        <span>{post.author}</span>
                        <span className="mx-2">•</span>
                        <Calendar className="mr-1 h-4 w-4" />
                        <span>{post.date}</span>
                      </div>
                      <div className="mt-4 flex items-center font-medium text-primary">
                        <span>Read more</span>
                        <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-12 flex justify-center">
              <Button variant="outline" className="rounded-full">
                Load More Articles
              </Button>
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-16">
          <div className="container">
            <div className="rounded-3xl bg-primary p-8 text-primary-foreground md:p-12">
              <div className="mx-auto max-w-3xl text-center">
                <h2 className="font-outfit text-3xl font-bold">Stay Updated with Real Estate Insights</h2>
                <p className="mt-4">
                  Subscribe to our newsletter to receive the latest news, market trends, and investment opportunities
                </p>
                <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                  <Input
                    placeholder="Enter your email address"
                    className="w-full max-w-md rounded-full bg-white/20 text-white placeholder:text-white/70 focus:bg-white/30 sm:max-w-xs"
                  />
                  <Button className="w-full rounded-full bg-white text-primary hover:bg-white/90 sm:w-auto">
                    Subscribe
                  </Button>
                </div>
                <p className="mt-4 text-sm text-primary-foreground/70">
                  We respect your privacy. Unsubscribe at any time.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <MainFooter />
    </div>
  )
}
