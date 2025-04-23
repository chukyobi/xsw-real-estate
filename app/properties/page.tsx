import { MainNavigation } from "@/components/navigation/main-navigation"
import { MainFooter } from "@/components/navigation/main-footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import Image from "next/image"
import { BedDouble, Bath, Maximize2, MapPin, Search, Filter, ArrowRight } from "lucide-react"

// Mock data for properties
const properties = [
  {
    id: 1,
    title: "Luxury Apartment in Ikoyi",
    location: "Ikoyi, Lagos",
    price: "₦120,000,000",
    type: "residential",
    bedrooms: 3,
    bathrooms: 3,
    size: "250 sqm",
    image: "/luxury-apartment-ikoyi.jpg",
    featured: true,
  },
  {
    id: 2,
    title: "Modern Office Space",
    location: "Victoria Island, Lagos",
    price: "₦85,000,000",
    type: "commercial",
    size: "350 sqm",
    image: "/office-space-vi.jpg",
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
    image: "/waterfront-villa.jpg",
    featured: true,
  },
  {
    id: 4,
    title: "Development Land",
    location: "Lekki, Lagos",
    price: "₦75,000,000",
    type: "land",
    size: "1000 sqm",
    image: "/development-land.jpg",
    featured: false,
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
    image: "/penthouse-apartment.jpg",
    featured: true,
  },
  {
    id: 6,
    title: "Retail Space",
    location: "Wuse, Abuja",
    price: "₦65,000,000",
    type: "commercial",
    size: "200 sqm",
    image: "/retail-space.jpg",
    featured: false,
  },
  {
    id: 7,
    title: "Family Home with Garden",
    location: "Ikeja GRA, Lagos",
    price: "₦95,000,000",
    type: "residential",
    bedrooms: 4,
    bathrooms: 3,
    size: "400 sqm",
    image: "/family-home.jpg",
    featured: false,
  },
  {
    id: 8,
    title: "Industrial Warehouse",
    location: "Agbara, Ogun",
    price: "₦120,000,000",
    type: "commercial",
    size: "1500 sqm",
    image: "/industrial-warehouse.jpg",
    featured: false,
  },
]

export default function PropertiesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <MainNavigation />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-muted/30 py-16 md:py-24">
          <div className="mx-auto max-w-[1400px] px-4">
            <div className="text-center">
              <h1 className="font-outfit text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
                Discover Your Perfect Property
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
                Browse our extensive collection of premium properties across Nigeria
              </p>
            </div>

            <div className="mt-12">
              <Card className="overflow-hidden rounded-3xl border-none shadow-md">
                <CardContent className="p-6">
                  <div className="grid gap-4 md:grid-cols-5">
                    <div className="space-y-2">
                      <label htmlFor="search" className="text-sm font-medium">
                        Search
                      </label>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input id="search" placeholder="Search properties..." className="rounded-xl pl-9" />
                      </div>
                    </div>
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
                          <SelectItem value="residential">Residential</SelectItem>
                          <SelectItem value="commercial">Commercial</SelectItem>
                          <SelectItem value="land">Land</SelectItem>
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
                  <div className="mt-4 flex items-center justify-end">
                    <Button variant="ghost" size="sm" className="gap-1">
                      <Filter className="h-4 w-4" />
                      Advanced Filters
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Properties Section */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-[1400px] px-4">
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div>
                <h2 className="font-outfit text-3xl font-bold tracking-tight">All Properties</h2>
                <p className="text-muted-foreground">Showing {properties.length} properties</p>
              </div>
              <div className="flex items-center gap-4">
                <Select defaultValue="newest">
                  <SelectTrigger className="w-[180px] rounded-xl">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest First</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="size">Size</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Tabs defaultValue="all" className="w-full">
              <TabsList className="mb-8 font-outfit">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="residential">Residential</TabsTrigger>
                <TabsTrigger value="commercial">Commercial</TabsTrigger>
                <TabsTrigger value="land">Land</TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="mt-0">
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {properties.map((property) => (
                    <PropertyCard key={property.id} property={property} />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="residential" className="mt-0">
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {properties
                    .filter((p) => p.type === "residential")
                    .map((property) => (
                      <PropertyCard key={property.id} property={property} />
                    ))}
                </div>
              </TabsContent>

              <TabsContent value="commercial" className="mt-0">
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {properties
                    .filter((p) => p.type === "commercial")
                    .map((property) => (
                      <PropertyCard key={property.id} property={property} />
                    ))}
                </div>
              </TabsContent>

              <TabsContent value="land" className="mt-0">
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {properties
                    .filter((p) => p.type === "land")
                    .map((property) => (
                      <PropertyCard key={property.id} property={property} />
                    ))}
                </div>
              </TabsContent>
            </Tabs>

            <div className="mt-12 flex items-center justify-center gap-2">
              <Button variant="outline" size="icon" className="rounded-full">
                1
              </Button>
              <Button variant="outline" size="icon" className="rounded-full">
                2
              </Button>
              <Button variant="outline" size="icon" className="rounded-full">
                3
              </Button>
              <Button variant="outline" size="icon" className="rounded-full">
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </section>
      </main>
      <MainFooter />
    </div>
  )
}

function PropertyCard({ property }: { property: any }) {
  return (
    <Card className="group relative overflow-hidden rounded-3xl border-none shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl">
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
        {property.featured && (
          <Badge className="absolute left-4 top-4 bg-primary text-primary-foreground">Featured</Badge>
        )}
        <Badge className="absolute right-4 top-4" variant="secondary">
          {property.type === "residential" ? "Residential" : property.type === "commercial" ? "Commercial" : "Land"}
        </Badge>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-white">
          <h3 className="font-outfit text-xl font-semibold">{property.title}</h3>
          <div className="mt-1 flex items-center text-white/80">
            <MapPin className="mr-1 h-4 w-4" />
            <span className="text-sm">{property.location}</span>
          </div>
          <div className="mt-4 flex flex-wrap gap-4 text-sm text-white/80">
            {property.bedrooms && (
              <div className="flex items-center">
                <BedDouble className="mr-1 h-4 w-4" />
                <span>{property.bedrooms} Beds</span>
              </div>
            )}
            {property.bathrooms && (
              <div className="flex items-center">
                <Bath className="mr-1 h-4 w-4" />
                <span>{property.bathrooms} Baths</span>
              </div>
            )}
            {property.size && (
              <div className="flex items-center">
                <Maximize2 className="mr-1 h-4 w-4" />
                <span>{property.size}</span>
              </div>
            )}
          </div>
          <div className="mt-4 flex items-center justify-between">
            <div className="font-outfit text-xl font-semibold">{property.price}</div>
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
  )
}
