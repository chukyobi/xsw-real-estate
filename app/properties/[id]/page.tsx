import { MainNavigation } from "@/components/navigation/main-navigation"
import { MainFooter } from "@/components/navigation/main-footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"
import Image from "next/image"
import {
  BedDouble,
  Bath,
  Maximize2,
  MapPin,
  Calendar,
  Phone,
  Mail,
  Share2,
  Heart,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react"
import { FaWhatsapp } from "react-icons/fa"

// Mock property data - in a real app, this would come from a database
const properties = [
  {
    id: "1",
    title: "Luxury Apartment in Ikoyi",
    description:
      "This stunning luxury apartment in the heart of Ikoyi offers breathtaking views of the Lagos Lagoon. With high-end finishes, spacious rooms, and top-of-the-line appliances, this property represents the pinnacle of urban living in Lagos.",
    longDescription:
      "Experience the epitome of luxury living in this exquisite apartment located in the prestigious Ikoyi neighborhood. This meticulously designed residence features an open floor plan with floor-to-ceiling windows that flood the space with natural light and offer panoramic views of the Lagos Lagoon.\n\nThe gourmet kitchen is equipped with premium appliances, custom cabinetry, and stone countertops. The master suite includes a spa-like bathroom with a soaking tub and a walk-in closet. Two additional bedrooms provide comfortable accommodations for family or guests.\n\nResidents enjoy access to world-class amenities including a swimming pool, fitness center, 24-hour security, and concierge services. The property is conveniently located near upscale shopping, fine dining, and entertainment options.",
    location: "Ikoyi, Lagos",
    price: "₦120,000,000",
    type: "residential",
    bedrooms: 3,
    bathrooms: 3,
    size: "250 sqm",
    yearBuilt: 2020,
    features: [
      "24/7 Security",
      "Swimming Pool",
      "Gym",
      "Parking Space",
      "Air Conditioning",
      "Balcony",
      "Elevator",
      "Backup Generator",
    ],
    images: [
      "/luxury-apartment-ikoyi.jpg",
      "/luxury-apartment-living.jpg",
      "/luxury-apartment-kitchen.jpg",
      "/luxury-apartment-bedroom.jpg",
      "/luxury-apartment-bathroom.jpg",
    ],
    agent: {
      name: "Oluwaseun Adeyemi",
      phone: "+234 800 123 4567",
      email: "oluwaseun@estateNigeria.com",
      image: "/agent-oluwaseun.jpg",
    },
    featured: true,
  },
]

export default function PropertyDetailPage({ params }: { params: { id: string } }) {
  // Find the property with the matching ID
  const property = properties.find((p) => p.id === params.id) || properties[0]

  return (
    <div className="flex min-h-screen flex-col">
      <MainNavigation />
      <main className="flex-1">
        {/* Property Header */}
        <section className="bg-muted/30 py-8">
          <div className="mx-auto max-w-[1400px] px-4">
            <div className="mb-6">
              <Link
                href="/properties"
                className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Properties
              </Link>
            </div>

            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div>
                <h1 className="font-outfit text-3xl font-bold tracking-tight md:text-4xl">{property.title}</h1>
                <div className="mt-2 flex items-center text-muted-foreground">
                  <MapPin className="mr-1 h-4 w-4" />
                  <span>{property.location}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary">{property.price}</div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" className="rounded-full">
                    <Heart className="h-5 w-5" />
                  </Button>
                  <Button variant="outline" size="icon" className="rounded-full">
                    <Share2 className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Property Images */}
        <section className="py-8">
          <div className="mx-auto max-w-[1400px] px-4">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div className="lg:col-span-2 lg:row-span-2">
                <div className="overflow-hidden rounded-3xl">
                  <Image
                    src={property.images[0] || "/placeholder.svg"}
                    alt={property.title}
                    width={800}
                    height={600}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              {property.images.slice(1, 5).map((image, index) => (
                <div key={index} className="overflow-hidden rounded-3xl">
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`${property.title} - Image ${index + 2}`}
                    width={400}
                    height={300}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Property Details */}
        <section className="py-8">
          <div className="mx-auto max-w-[1400px] px-4">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <Tabs defaultValue="overview" className="w-full">
                  <TabsList className="mb-8 font-outfit">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="features">Features</TabsTrigger>
                    <TabsTrigger value="location">Location</TabsTrigger>
                  </TabsList>

                  <TabsContent value="overview" className="mt-0">
                    <div className="space-y-6">
                      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                        {property.bedrooms && (
                          <Card className="overflow-hidden rounded-3xl border-none shadow-sm">
                            <CardContent className="flex items-center gap-4 p-4">
                              <BedDouble className="h-8 w-8 text-primary" />
                              <div>
                                <div className="text-sm text-muted-foreground">Bedrooms</div>
                                <div className="font-outfit text-lg font-semibold">{property.bedrooms}</div>
                              </div>
                            </CardContent>
                          </Card>
                        )}
                        {property.bathrooms && (
                          <Card className="overflow-hidden rounded-3xl border-none shadow-sm">
                            <CardContent className="flex items-center gap-4 p-4">
                              <Bath className="h-8 w-8 text-primary" />
                              <div>
                                <div className="text-sm text-muted-foreground">Bathrooms</div>
                                <div className="font-outfit text-lg font-semibold">{property.bathrooms}</div>
                              </div>
                            </CardContent>
                          </Card>
                        )}
                        {property.size && (
                          <Card className="overflow-hidden rounded-3xl border-none shadow-sm">
                            <CardContent className="flex items-center gap-4 p-4">
                              <Maximize2 className="h-8 w-8 text-primary" />
                              <div>
                                <div className="text-sm text-muted-foreground">Area</div>
                                <div className="font-outfit text-lg font-semibold">{property.size}</div>
                              </div>
                            </CardContent>
                          </Card>
                        )}
                        {property.yearBuilt && (
                          <Card className="overflow-hidden rounded-3xl border-none shadow-sm">
                            <CardContent className="flex items-center gap-4 p-4">
                              <Calendar className="h-8 w-8 text-primary" />
                              <div>
                                <div className="text-sm text-muted-foreground">Year Built</div>
                                <div className="font-outfit text-lg font-semibold">{property.yearBuilt}</div>
                              </div>
                            </CardContent>
                          </Card>
                        )}
                      </div>

                      <div>
                        <h3 className="mb-4 font-outfit text-xl font-semibold">Description</h3>
                        <div className="space-y-4 text-muted-foreground">
                          {property.longDescription.split("\n\n").map((paragraph, index) => (
                            <p key={index}>{paragraph}</p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="features" className="mt-0">
                    <div className="space-y-6">
                      <h3 className="mb-4 font-outfit text-xl font-semibold">Property Features</h3>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                        {property.features.map((feature, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <CheckCircle2 className="h-5 w-5 text-primary" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="location" className="mt-0">
                    <div className="space-y-6">
                      <h3 className="mb-4 font-outfit text-xl font-semibold">Location</h3>
                      <div className="overflow-hidden rounded-3xl">
                        <Image
                          src="/map-placeholder.jpg"
                          alt="Property Location Map"
                          width={1200}
                          height={600}
                          className="h-[400px] w-full object-cover"
                        />
                      </div>
                      <div className="mt-4">
                        <h4 className="font-outfit text-lg font-semibold">Neighborhood</h4>
                        <p className="mt-2 text-muted-foreground">
                          {property.title} is located in the prestigious {property.location} area, known for its upscale
                          amenities, security, and proximity to business districts. The neighborhood offers easy access
                          to shopping centers, restaurants, schools, and healthcare facilities.
                        </p>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>

              <div>
                <Card className="overflow-hidden rounded-3xl border-none shadow-md">
                  <CardContent className="p-6">
                    <div className="mb-6 text-center">
                      <h3 className="font-outfit text-xl font-semibold">Contact Agent</h3>
                    </div>
                    <div className="mb-6 flex items-center gap-4">
                      <div className="h-16 w-16 overflow-hidden rounded-full">
                        <Image
                          src={property.agent.image || "/placeholder.svg"}
                          alt={property.agent.name}
                          width={64}
                          height={64}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div>
                        <div className="font-outfit font-semibold">{property.agent.name}</div>
                        <div className="text-sm text-muted-foreground">Real Estate Agent</div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <Button className="w-full rounded-full font-outfit gap-2">
                        <Phone className="h-4 w-4" />
                        Call Agent
                      </Button>
                      <Button variant="outline" className="w-full rounded-full font-outfit gap-2">
                        <Mail className="h-4 w-4" />
                        Email Agent
                      </Button>
                      <Button
                        variant="outline"
                        className="w-full rounded-full font-outfit gap-2 bg-green-500 text-white hover:bg-green-600"
                      >
                        <FaWhatsapp className="h-4 w-4" />
                        WhatsApp
                      </Button>
                    </div>
                    <div className="mt-6">
                      <Button variant="ghost" className="w-full rounded-full font-outfit">
                        Schedule a Viewing
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="mt-6 overflow-hidden rounded-3xl border-none shadow-md">
                  <CardContent className="p-6">
                    <h3 className="mb-4 font-outfit text-xl font-semibold">Similar Properties</h3>
                    <div className="space-y-4">
                      {properties.slice(0, 2).map((similarProperty) => (
                        <div key={similarProperty.id} className="flex gap-4">
                          <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl">
                            <Image
                              src={similarProperty.images[0] || "/placeholder.svg"}
                              alt={similarProperty.title}
                              width={80}
                              height={80}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-outfit text-sm font-semibold">{similarProperty.title}</h4>
                            <div className="text-xs text-muted-foreground">{similarProperty.location}</div>
                            <div className="mt-1 text-sm font-medium text-primary">{similarProperty.price}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      <MainFooter />
    </div>
  )
}
