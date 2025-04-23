"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ArrowRight } from "lucide-react"

// Mock blog posts data
const blogPosts = [
  {
    id: 1,
    title: "Top 10 Neighborhoods in Lagos for Property Investment",
    excerpt:
      "Discover the most promising neighborhoods in Lagos for real estate investment, with insights on growth potential and ROI.",
    image: "/blog-lagos-investment.jpg",
    category: "Investment",
    date: "April 15, 2023",
    author: {
      name: "Oluwaseun Adeyemi",
      avatar: "/team-member-1.jpg",
    },
  },
  {
    id: 2,
    title: "How to Navigate Property Documentation in Nigeria",
    excerpt:
      "A comprehensive guide to understanding and processing property documentation in Nigeria's complex real estate market.",
    image: "/blog-documentation.jpg",
    category: "Guide",
    date: "March 28, 2023",
    author: {
      name: "Chioma Okonkwo",
      avatar: "/team-member-2.jpg",
    },
  },
  {
    id: 3,
    title: "The Rise of Luxury Real Estate in Abuja",
    excerpt:
      "Exploring the growing luxury property market in Abuja and what it means for investors and homebuyers alike.",
    image: "/blog-abuja-luxury.jpg",
    category: "Market Trends",
    date: "February 12, 2023",
    author: {
      name: "Ibrahim Bello",
      avatar: "/team-member-3.jpg",
    },
  },
]

export function BlogFeature() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate section title
      gsap.fromTo(".blog-title", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" })

      // Animate featured post
      gsap.fromTo(
        ".featured-post",
        { opacity: 0, x: -50 },
        { opacity: 1, x: 0, duration: 1, delay: 0.2, ease: "power2.out" },
      )

      // Animate other posts
      gsap.fromTo(
        ".blog-post",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          delay: 0.4,
          ease: "power2.out",
        },
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-16 md:py-24 bg-muted/30">
      <div className="container">
        <div className="blog-title space-y-4 text-center mb-12">
          <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary">Our Blog</div>
          <h2 className="font-outfit text-3xl font-bold tracking-tight sm:text-4xl">Latest Insights & News</h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Stay informed with the latest trends, tips, and insights in Nigerian real estate
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-12">
          {/* Featured Post */}
          <div className="featured-post md:col-span-7 lg:col-span-8">
            <div className="group relative overflow-hidden rounded-3xl">
              <div className="aspect-[16/9] w-full overflow-hidden">
                <Image
                  src={blogPosts[0].image || "/placeholder.svg"}
                  alt={blogPosts[0].title}
                  width={800}
                  height={450}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent p-6 flex flex-col justify-end text-white">
                <div className="mb-2">
                  <span className="inline-block rounded-full bg-primary px-3 py-1 text-xs font-medium">
                    {blogPosts[0].category}
                  </span>
                </div>
                <h3 className="font-outfit text-2xl font-bold mb-2 md:text-3xl">{blogPosts[0].title}</h3>
                <p className="mb-4 text-white/80 line-clamp-2">{blogPosts[0].excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 overflow-hidden rounded-full">
                      <Image
                        src={blogPosts[0].author.avatar || "/placeholder.svg"}
                        alt={blogPosts[0].author.name}
                        width={32}
                        height={32}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="text-sm">
                      <p className="font-medium">{blogPosts[0].author.name}</p>
                      <p className="text-white/70">{blogPosts[0].date}</p>
                    </div>
                  </div>
                  <Link href={`/blog/${blogPosts[0].id}`}>
                    <Button
                      variant="outline"
                      size="sm"
                      className="rounded-full border-white/20 text-white hover:bg-white/20"
                    >
                      Read More
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Other Posts */}
          <div className="md:col-span-5 lg:col-span-4 space-y-6">
            {blogPosts.slice(1, 3).map((post, index) => (
              <div key={post.id} className={`blog-post group`}>
                <Link
                  href={`/blog/${post.id}`}
                  className="flex flex-col gap-4 rounded-2xl border p-4 transition-all hover:bg-muted"
                >
                  <div className="flex items-start gap-4">
                    <div className="aspect-square h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl">
                      <Image
                        src={post.image || "/placeholder.svg"}
                        alt={post.title}
                        width={80}
                        height={80}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div>
                      <div className="mb-1">
                        <span className="inline-block rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                          {post.category}
                        </span>
                      </div>
                      <h3 className="font-outfit text-base font-semibold line-clamp-2">{post.title}</h3>
                      <p className="mt-1 text-xs text-muted-foreground">{post.date}</p>
                    </div>
                  </div>
                </Link>
              </div>
            ))}

            <Link href="/blog" className="blog-post block">
              <Button variant="outline" className="w-full group">
                View All Articles
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
