"use client"

import { MainNavigation } from "@/components/navigation/main-navigation"
import { MainFooter } from "@/components/navigation/main-footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import Image from "next/image"
import {
  Calendar,
  Clock,
  ArrowLeft,
  Share2,
  Bookmark,
  ThumbsUp,
  MessageSquare,
  Facebook,
  Twitter,
  Linkedin,
} from "lucide-react"
import { useEffect, useRef } from "react"
import gsap from "gsap"

// Mock data for blog posts
const blogPosts = [
  {
    id: "1",
    title: "Top 10 Neighborhoods to Invest in Lagos in 2023",
    excerpt:
      "Discover the most promising neighborhoods in Lagos for real estate investment, with insights on property appreciation and rental yields.",
    content: `
      <p>The Lagos real estate market continues to be one of the most dynamic and promising investment destinations in Africa. With a growing population and increasing urbanization, property values in select neighborhoods have shown remarkable resilience and growth potential.</p>
      
      <h2>1. Ikoyi</h2>
      <p>Long established as Lagos's premier luxury residential area, Ikoyi continues to attract high-net-worth investors. Properties here command some of the highest prices in the city, but also offer excellent rental yields and strong appreciation potential.</p>
      <p>Key investment metrics:</p>
      <ul>
        <li>Average ROI: 12-15% annually</li>
        <li>Rental yield: 6-8%</li>
        <li>Property appreciation: 10-12% annually</li>
      </ul>
      
      <h2>2. Lekki Phase 1</h2>
      <p>Lekki Phase 1 has transformed from an emerging area to one of Lagos's most sought-after residential neighborhoods. Its proximity to business districts and lifestyle amenities makes it particularly attractive to young professionals and expatriates.</p>
      
      <h2>3. Victoria Island</h2>
      <p>As a commercial hub with a growing residential component, Victoria Island offers investors the opportunity to tap into both the residential and commercial real estate markets. Mixed-use developments here have shown particularly strong performance.</p>
      
      <h2>4. Oniru Estate</h2>
      <p>Adjacent to Victoria Island, Oniru Estate has seen significant development in recent years. Its waterfront properties and growing commercial infrastructure make it an attractive investment destination.</p>
      
      <h2>5. Ikeja GRA</h2>
      <p>On the mainland, Ikeja GRA stands out as a premium residential area with excellent infrastructure and proximity to the international airport. Property values here have shown steady growth, with particularly strong rental demand.</p>
      
      <h2>6. Magodo</h2>
      <p>Offering a suburban feel with good security and infrastructure, Magodo has become increasingly popular among middle to upper-middle-class families. Property values have appreciated significantly over the past decade.</p>
      
      <h2>7. Yaba</h2>
      <p>With its growing tech ecosystem and proximity to universities, Yaba has emerged as a hotspot for residential investments targeting young professionals and students. The rental market here is particularly robust.</p>
      
      <h2>8. Ajah</h2>
      <p>As development extends along the Lekki corridor, Ajah has become an attractive option for investors seeking more affordable entry points with strong growth potential. Infrastructure improvements have accelerated property appreciation in recent years.</p>
      
      <h2>9. Gbagada</h2>
      <p>This mainland neighborhood offers a good balance of affordability and proximity to key commercial areas. Its improving infrastructure and growing middle-class population make it a promising investment location.</p>
      
      <h2>10. Surulere</h2>
      <p>With its central location and established infrastructure, Surulere continues to attract investors looking for stable rental income. Its diverse housing stock offers multiple entry points for investors.</p>
      
      <h2>Investment Considerations</h2>
      <p>When investing in Lagos real estate, consider these key factors:</p>
      <ul>
        <li>Infrastructure development: Areas with planned or ongoing infrastructure projects often see accelerated property appreciation.</li>
        <li>Title documentation: Ensure properties have clean titles, preferably with Certificate of Occupancy (C of O).</li>
        <li>Flooding risk: Some areas of Lagos are prone to flooding during the rainy season. Conduct thorough due diligence on this aspect.</li>
        <li>Security: Neighborhood security varies significantly across Lagos. Factor security arrangements into your investment decisions.</li>
        <li>Property taxes and fees: Understand all associated costs, including Land Use Charge and service charges for estates.</li>
      </ul>
      
      <h2>Conclusion</h2>
      <p>Lagos's real estate market offers diverse investment opportunities across different price points and property types. By focusing on neighborhoods with strong fundamentals and growth drivers, investors can position themselves for attractive returns in both the short and long term.</p>
      
      <p>Remember that real estate investment requires thorough research and due diligence. Consider working with reputable real estate professionals who understand the local market dynamics and can guide you through the investment process.</p>
    `,
    image: "/blog-lagos-investment.jpg",
    category: "Investment",
    author: {
      name: "Oluwaseun Adeyemi",
      role: "Chief Investment Officer",
      avatar: "/author-oluwaseun.jpg",
    },
    date: "June 15, 2023",
    readTime: "8 min read",
    tags: ["Investment", "Lagos", "Real Estate", "Property Market"],
    relatedPosts: [2, 5, 3],
  },
  {
    id: "2",
    title: "How to Navigate Property Documentation in Nigeria",
    excerpt:
      "A comprehensive guide to understanding and processing property documentation in Nigeria, including C of O, Governor's Consent, and more.",
    content: `Content for post 2`,
    image: "/blog-documentation.jpg",
    category: "Legal",
    author: {
      name: "Chioma Okonkwo",
      role: "Legal Advisor",
      avatar: "/author-chioma.jpg",
    },
    date: "May 28, 2023",
    readTime: "12 min read",
    tags: ["Legal", "Documentation", "Property Rights"],
    relatedPosts: [1, 3, 6],
  },
  {
    id: "3",
    title: "The Rise of Luxury Real Estate in Abuja",
    excerpt:
      "Exploring the growing luxury real estate market in Abuja and what's driving the demand for high-end properties in Nigeria's capital.",
    content: `Content for post 3`,
    image: "/blog-abuja-luxury.jpg",
    category: "Market Trends",
    author: {
      name: "Ibrahim Bello",
      role: "Market Analyst",
      avatar: "/author-ibrahim.jpg",
    },
    date: "April 10, 2023",
    readTime: "10 min read",
    tags: ["Luxury", "Abuja", "Market Analysis"],
    relatedPosts: [1, 2, 5],
  },
]

export default function BlogPostPage({ params }: { params: { id: string } }) {
  // Find the post with the matching ID
  const post = blogPosts.find((p) => p.id === params.id) || blogPosts[0]

  // Get related posts
  const relatedPosts = post.relatedPosts
    ? post.relatedPosts.map((id) => blogPosts.find((p) => p.id === id.toString()))
    : []

  const pageRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(".blog-header", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" })

      // Content animation
      gsap.fromTo(
        ".blog-content",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.3,
          ease: "power2.out",
        },
      )

      // Related posts animation
      gsap.fromTo(
        ".related-post",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          delay: 0.5,
          ease: "power2.out",
        },
      )
    }, pageRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={pageRef} className="flex min-h-screen flex-col">
      <MainNavigation />
      <main className="flex-1">
        {/* Back Button */}
        <div className="container py-6">
          <Link href="/blog" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Blog
          </Link>
        </div>

        {/* Blog Header */}
        <section className="blog-header container pb-8 pt-4">
          <div className="mx-auto max-w-4xl">
            <Badge className="mb-4">{post.category}</Badge>
            <h1 className="font-outfit text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">{post.title}</h1>
            <div className="mt-6 flex flex-wrap items-center gap-4 border-b border-muted pb-6">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={post.author.avatar || "/placeholder.svg"} alt={post.author.name} />
                  <AvatarFallback>{post.author.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-medium">{post.author.name}</div>
                  <div className="text-sm text-muted-foreground">{post.author.role}</div>
                </div>
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <Calendar className="mr-1 h-4 w-4" />
                  <span>{post.date}</span>
                </div>
                <div className="flex items-center">
                  <Clock className="mr-1 h-4 w-4" />
                  <span>{post.readTime}</span>
                </div>
              </div>
              <div className="ml-auto flex items-center gap-2">
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Share2 className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Bookmark className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Image */}
        <section className="container pb-12">
          <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl">
            <Image
              src={post.image || "/placeholder.svg"}
              alt={post.title}
              width={1200}
              height={675}
              className="h-full w-full object-cover"
            />
          </div>
        </section>

        {/* Blog Content */}
        <section className="blog-content container pb-16">
          <div className="mx-auto max-w-4xl">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-[1fr_3fr]">
              {/* Social Sharing Sidebar */}
              <div className="hidden md:block">
                <div className="sticky top-24 space-y-4">
                  <div className="rounded-full bg-muted p-3">
                    <ThumbsUp className="h-5 w-5" />
                  </div>
                  <div className="rounded-full bg-muted p-3">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <div className="rounded-full bg-blue-500 p-3 text-white">
                    <Facebook className="h-5 w-5" />
                  </div>
                  <div className="rounded-full bg-sky-500 p-3 text-white">
                    <Twitter className="h-5 w-5" />
                  </div>
                  <div className="rounded-full bg-blue-700 p-3 text-white">
                    <Linkedin className="h-5 w-5" />
                  </div>
                </div>
              </div>

              {/* Main Content */}
              <div
                className="prose prose-lg max-w-none dark:prose-invert"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            </div>

            {/* Tags */}
            <div className="mt-12 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="rounded-full">
                  {tag}
                </Badge>
              ))}
            </div>

            {/* Author Bio */}
            <div className="mt-12 rounded-3xl bg-muted/30 p-6">
              <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
                <Avatar className="h-16 w-16">
                  <AvatarImage src={post.author.avatar || "/placeholder.svg"} alt={post.author.name} />
                  <AvatarFallback>{post.author.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-outfit text-xl font-semibold">{post.author.name}</h3>
                  <p className="text-muted-foreground">{post.author.role}</p>
                  <p className="mt-2">
                    A real estate expert with over 10 years of experience in the Nigerian property market, specializing
                    in investment strategies and market analysis.
                  </p>
                </div>
              </div>
            </div>

            {/* Social Sharing Mobile */}
            <div className="mt-8 flex items-center justify-between rounded-3xl bg-muted/30 p-4 md:hidden">
              <div className="text-sm font-medium">Share this article</div>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full bg-blue-500 text-white">
                  <Facebook className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full bg-sky-500 text-white">
                  <Twitter className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full bg-blue-700 text-white">
                  <Linkedin className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Related Posts */}
        <section className="bg-muted/30 py-16">
          <div className="container">
            <h2 className="mb-8 font-outfit text-3xl font-bold tracking-tight">Related Articles</h2>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPosts.map(
                (post) =>
                  post && (
                    <Link key={post.id} href={`/blog/${post.id}`} className="related-post group">
                      <Card className="overflow-hidden rounded-3xl border-none shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                        <div className="aspect-[16/9] w-full overflow-hidden">
                          <Image
                            src={post.image || "/placeholder.svg"}
                            alt={post.title}
                            width={600}
                            height={340}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <CardContent className="p-6">
                          <Badge variant="outline" className="mb-2 bg-primary/10 text-primary">
                            {post.category}
                          </Badge>
                          <h3 className="font-outfit text-xl font-semibold group-hover:text-primary">{post.title}</h3>
                          <div className="mt-4 flex items-center text-sm text-muted-foreground">
                            <Calendar className="mr-1 h-4 w-4" />
                            <span>{post.date}</span>
                            <span className="mx-2">•</span>
                            <Clock className="mr-1 h-4 w-4" />
                            <span>{post.readTime}</span>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  ),
              )}
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-16">
          <div className="container">
            <div className="mx-auto max-w-3xl rounded-3xl bg-primary p-8 text-center text-primary-foreground md:p-12">
              <h2 className="font-outfit text-3xl font-bold">Never Miss an Update</h2>
              <p className="mt-4">Subscribe to our newsletter to receive the latest insights on Nigerian real estate</p>
              <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="w-full max-w-md rounded-full bg-white/20 p-3 text-white placeholder:text-white/70 focus:bg-white/30 sm:max-w-xs"
                />
                <Button className="w-full rounded-full bg-white text-primary hover:bg-white/90 sm:w-auto">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <MainFooter />
    </div>
  )
}
