"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BedDouble, Bath, Maximize2, MapPin, Search, Plus, ArrowRight, X } from "lucide-react"
import Image from "next/image"
import gsap from "gsap"
import { Dialog, DialogContent, DialogClose } from "@/components/ui/dialog"

// Mock data for properties
const properties = [
  {
    id: 1,
    title: "Luxury Apartment in Ikoyi",
    location: "Ikoyi, Lagos",
    price: "₦120,000,000",
    commission: "₦6,000,000 (5%)",
    type: "residential",
    status: "available",
    bedrooms: 3,
    bathrooms: 3,
    size: "250 sqm",
    image: "/placeholder.svg?height=600&width=800",
    description:
      "This luxurious apartment in the heart of Ikoyi offers stunning views of the Lagos Lagoon. The property features high-end finishes, a spacious living area, modern kitchen, and a private balcony. The building includes amenities such as 24/7 security, a swimming pool, gym, and underground parking.",
    features: [
      "24/7 Security",
      "Swimming Pool",
      "Gym",
      "Underground Parking",
      "Backup Generator",
      "Air Conditioning",
      "High-speed Internet",
      "Smart Home Features",
    ],
    agent: {
      name: "Estate Nigeria",
      contact: "+234 800 123 4567",
      email: "info@estatenigeria.com",
    },
  },
  {
    id: 2,
    title: "Modern Office Space",
    location: "Victoria Island, Lagos",
    price: "₦85,000,000",
    commission: "₦4,250,000 (5%)",
    type: "commercial",
    status: "available",
    size: "350 sqm",
    image: "/placeholder.svg?height=600&width=800",
    description:
      "Prime commercial property located in the business district of Victoria Island. This modern office space is ideal for businesses looking for a prestigious address. The space is open-plan with the possibility to create private offices. Features include high-speed internet infrastructure, central air conditioning, and backup power.",
    features: [
      "Prime Location",
      "Open Plan Layout",
      "High-speed Internet Infrastructure",
      "Central Air Conditioning",
      "Backup Power",
      "24/7 Security",
      "Elevator Access",
      "Parking Space",
    ],
    agent: {
      name: "Estate Nigeria",
      contact: "+234 800 123 4567",
      email: "info@estatenigeria.com",
    },
  },
  {
    id: 3,
    title: "Waterfront Villa",
    location: "Banana Island, Lagos",
    price: "₦450,000,000",
    commission: "₦22,500,000 (5%)",
    type: "residential",
    status: "available",
    bedrooms: 5,
    bathrooms: 6,
    size: "600 sqm",
    image: "/placeholder.svg?height=600&width=800",
    description:
      "Exclusive waterfront villa on Banana Island, one of Nigeria's most prestigious addresses. This magnificent property offers unparalleled luxury with direct access to the waterfront. Features include a private jetty, swimming pool, home theater, wine cellar, and staff quarters. The villa is finished to the highest standards with imported materials.",
    features: [
      "Waterfront Access",
      "Private Jetty",
      "Swimming Pool",
      "Home Theater",
      "Wine Cellar",
      "Staff Quarters",
      "Smart Home System",
      "Landscaped Garden",
      "CCTV Surveillance",
    ],
    agent: {
      name: "Estate Nigeria",
      contact: "+234 800 123 4567",
      email: "info@estatenigeria.com",
    },
  },
  {
    id: 4,
    title: "Development Land",
    location: "Lekki, Lagos",
    price: "₦75,000,000",
    commission: "₦3,750,000 (5%)",
    type: "land",
    status: "available",
    size: "1000 sqm",
    image: "/placeholder.svg?height=600&width=800",
    description:
      "Prime development land in the rapidly growing Lekki area. This plot is ideal for residential or mixed-use development. The land has a C of O (Certificate of Occupancy) and is free from any encumbrances. Located close to major roads and upcoming infrastructure projects, this represents an excellent investment opportunity.",
    features: [
      "C of O Available",
      "No Encumbrances",
      "Rectangular Shape",
      "Good Topography",
      "Close to Major Roads",
      "Near Upcoming Infrastructure",
      "High ROI Potential",
      "Suitable for Various Developments",
    ],
    agent: {
      name: "Estate Nigeria",
      contact: "+234 800 123 4567",
      email: "info@estatenigeria.com",
    },
  },
  {
    id: 5,
    title: "Penthouse Apartment",
    location: "Maitama, Abuja",
    price: "₦180,000,000",
    commission: "₦9,000,000 (5%)",
    type: "residential",
    status: "pending",
    bedrooms: 4,
    bathrooms: 4,
    size: "350 sqm",
    image: "/placeholder.svg?height=600&width=800",
    description:
      "Luxurious penthouse apartment in the prestigious Maitama district of Abuja. This property offers panoramic views of the city and features high ceilings, floor-to-ceiling windows, and premium finishes throughout. The building includes a concierge service, rooftop pool, and private elevator access.",
    features: [
      "Panoramic Views",
      "Private Elevator Access",
      "Rooftop Pool",
      "Concierge Service",
      "High Ceilings",
      "Premium Finishes",
      "Smart Home Technology",
      "24/7 Security",
    ],
    agent: {
      name: "Estate Nigeria",
      contact: "+234 800 123 4567",
      email: "info@estatenigeria.com",
    },
  },
  {
    id: 6,
    title: "Retail Space",
    location: "Wuse, Abuja",
    price: "₦65,000,000",
    commission: "₦3,250,000 (5%)",
    type: "commercial",
    status: "sold",
    size: "200 sqm",
    image: "/placeholder.svg?height=600&width=800",
    description:
      "Prime retail space in the busy commercial district of Wuse, Abuja. This property offers excellent visibility and foot traffic, making it ideal for retail businesses. The space features large display windows, storage area, and customer parking. Located near major banks and shopping centers.",
    features: [
      "High Visibility Location",
      "Large Display Windows",
      "Storage Area",
      "Customer Parking",
      "Near Major Banks",
      "High Foot Traffic",
      "24/7 Security",
      "Backup Power",
    ],
    agent: {
      name: "Estate Nigeria",
      contact: "+234 800 123 4567",
      email: "info@estatenigeria.com",
    },
  },
]

export function AgentProperties() {
  const [searchTerm, setSearchTerm] = useState("")
  const [propertyType, setPropertyType] = useState("all")
  const [filteredProperties, setFilteredProperties] = useState(properties)
  const [selectedProperty, setSelectedProperty] = useState<any>(null)
  const [showPropertyModal, setShowPropertyModal] = useState(false)

  const pageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate heading
      gsap.fromTo(".properties-heading", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" })

      // Animate filters
      gsap.fromTo(
        ".filters-container",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: 0.2,
          ease: "power2.out",
        },
      )

      // Animate tabs
      gsap.fromTo(
        ".tabs-container",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: 0.3,
          ease: "power2.out",
        },
      )

      // Animate property cards
      gsap.fromTo(
        ".property-card",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          delay: 0.4,
          ease: "power2.out",
        },
      )
    }, pageRef)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    // Filter properties based on search term and property type
    const filtered = properties.filter((property) => {
      const matchesSearch =
        property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.location.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesType = propertyType === "all" || property.type === propertyType
      return matchesSearch && matchesType
    })

    setFilteredProperties(filtered)
  }, [searchTerm, propertyType])

  const handleViewDetails = (property: any) => {
    setSelectedProperty(property)
    setShowPropertyModal(true)
  }

  return (
    <div ref={pageRef} className="space-y-8">
      <div className="properties-heading">
        <h2 className="font-outfit text-3xl font-bold tracking-tight">Properties</h2>
        <p className="text-muted-foreground">Browse and manage properties available for promotion</p>
      </div>

      <div className="filters-container flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search properties..."
            className="pl-9"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <Select value={propertyType} onValueChange={setPropertyType}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Property Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="residential">Residential</SelectItem>
              <SelectItem value="commercial">Commercial</SelectItem>
              <SelectItem value="land">Land</SelectItem>
            </SelectContent>
          </Select>
          <Button className="font-outfit">
            <Plus className="mr-2 h-4 w-4" />
            Request Listing
          </Button>
        </div>
      </div>

      <div className="tabs-container">
        <Tabs defaultValue="available">
          <TabsList className="font-outfit">
            <TabsTrigger value="available">Available</TabsTrigger>
            <TabsTrigger value="pending">Pending</TabsTrigger>
            <TabsTrigger value="sold">Sold</TabsTrigger>
          </TabsList>
          <TabsContent value="available" className="mt-6">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProperties
                .filter((p) => p.status === "available")
                .map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    onViewDetails={() => handleViewDetails(property)}
                  />
                ))}
            </div>
          </TabsContent>
          <TabsContent value="pending" className="mt-6">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProperties
                .filter((p) => p.status === "pending")
                .map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    onViewDetails={() => handleViewDetails(property)}
                  />
                ))}
            </div>
          </TabsContent>
          <TabsContent value="sold" className="mt-6">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProperties
                .filter((p) => p.status === "sold")
                .map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    onViewDetails={() => handleViewDetails(property)}
                  />
                ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Property Details Modal */}
      <Dialog open={showPropertyModal} onOpenChange={setShowPropertyModal}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden">
          <DialogClose className="absolute right-4 top-4 z-10 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
          </DialogClose>

          {selectedProperty && (
            <div className="grid md:grid-cols-2">
              {/* Property Image */}
              <div className="relative h-full min-h-[300px]">
                <Image
                  src={selectedProperty.image || "/placeholder.svg"}
                  alt={selectedProperty.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute bottom-4 left-4">
                  <Badge className="bg-primary text-white">
                    {selectedProperty.type === "residential"
                      ? "Residential"
                      : selectedProperty.type === "commercial"
                        ? "Commercial"
                        : "Land"}
                  </Badge>
                </div>
              </div>

              {/* Property Details */}
              <div className="flex flex-col p-6 max-h-[80vh] overflow-y-auto">
                <h2 className="text-2xl font-bold">{selectedProperty.title}</h2>
                <div className="mt-2 flex items-center text-muted-foreground">
                  <MapPin className="mr-1 h-4 w-4" />
                  <span>{selectedProperty.location}</span>
                </div>

                <div className="mt-4 flex flex-wrap gap-4 text-sm">
                  {selectedProperty.bedrooms && (
                    <div className="flex items-center">
                      <BedDouble className="mr-1 h-4 w-4 text-muted-foreground" />
                      <span>{selectedProperty.bedrooms} Beds</span>
                    </div>
                  )}
                  {selectedProperty.bathrooms && (
                    <div className="flex items-center">
                      <Bath className="mr-1 h-4 w-4 text-muted-foreground" />
                      <span>{selectedProperty.bathrooms} Baths</span>
                    </div>
                  )}
                  {selectedProperty.size && (
                    <div className="flex items-center">
                      <Maximize2 className="mr-1 h-4 w-4 text-muted-foreground" />
                      <span>{selectedProperty.size}</span>
                    </div>
                  )}
                </div>

                <div className="mt-4 space-y-1">
                  <div className="text-2xl font-bold text-primary">{selectedProperty.price}</div>
                  <div className="text-sm text-muted-foreground">Commission: {selectedProperty.commission}</div>
                </div>

                <div className="mt-6">
                  <h3 className="text-lg font-semibold">Description</h3>
                  <p className="mt-2 text-muted-foreground">{selectedProperty.description}</p>
                </div>

                <div className="mt-6">
                  <h3 className="text-lg font-semibold">Features</h3>
                  <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-2">
                    {selectedProperty.features.map((feature: string, index: number) => (
                      <li key={index} className="flex items-center text-muted-foreground">
                        <div className="mr-2 h-1.5 w-1.5 rounded-full bg-primary"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <h3 className="text-lg font-semibold">Contact</h3>
                  <div className="mt-2 space-y-1 text-muted-foreground">
                    <p>{selectedProperty.agent.name}</p>
                    <p>{selectedProperty.agent.contact}</p>
                    <p>{selectedProperty.agent.email}</p>
                  </div>
                </div>

                <div className="mt-auto pt-6 flex gap-4">
                  <Button className="flex-1">Promote Property</Button>
                  <Button variant="outline" className="flex-1">
                    Schedule Viewing
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

function PropertyCard({ property, onViewDetails }: { property: any; onViewDetails: () => void }) {
  return (
    <Card className="property-card group overflow-hidden border-none shadow-md transition-all hover:-translate-y-1 hover:shadow-lg">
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
        {property.status === "pending" && (
          <Badge className="absolute right-4 top-4 bg-yellow-500 text-white">Pending</Badge>
        )}
        {property.status === "sold" && <Badge className="absolute right-4 top-4 bg-green-500 text-white">Sold</Badge>}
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
        <div className="mt-4 flex flex-col gap-1">
          <div className="font-outfit text-lg font-semibold text-primary">{property.price}</div>
          <div className="text-sm text-muted-foreground">Commission: {property.commission}</div>
        </div>
      </CardContent>
      <CardFooter>
        <Button variant="outline" className="w-full font-outfit group/btn" onClick={onViewDetails}>
          View Details
          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
        </Button>
      </CardFooter>
    </Card>
  )
}
