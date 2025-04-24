import { MainNavigation } from "@/components/navigation/main-navigation"
import { MainFooter } from "@/components/navigation/main-footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import Image from "next/image"
import { CheckCircle2, Award, Users, Building, MapPin, Calendar } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <MainNavigation />
      <main className="flex-1">
        {/* Hero Section */}
       <section className="relative bg-muted/30 py-16 md:py-24">
  {/* Background with dotted grid and faded image */}
  <div className="absolute inset-0 overflow-hidden">
    {/* Dotted grid background */}
    <div 
      className="absolute inset-0 opacity-10"
      style={{
        backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'20\' height=\'20\' viewBox=\'0 0 20 20\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Ccircle cx=\'10\' cy=\'10\' r=\'1\' fill=\'%23000000\'/%3E%3C/svg%3E")',
        backgroundSize: '20px 20px'
      }}
    ></div>
    
    {/* Faded background image */}
    <div 
      className="absolute inset-0 opacity-5 bg-cover bg-center"
      style={{
        backgroundImage: 'url("/about02.jpg")',
        backgroundBlendMode: 'overlay'
      }}
    ></div>
    
    {/* Gradient blobs */}
    <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-primary/10 blur-3xl"></div>
    <div className="absolute -bottom-10 -left-10 h-64 w-64 rounded-full bg-primary/10 blur-3xl"></div>
  </div>

  <div className="container relative">
    <div className="grid gap-12 md:grid-cols-2 md:items-center">
      <div className="space-y-6">
        <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary">About Us</div>
        <h1 className="font-outfit text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          Nigeria's Premier Real Estate Company
        </h1>
        <p className="text-lg text-muted-foreground">
          Founded in 2008, EstateNigeria has grown to become the leading real estate company in Nigeria,
          providing exceptional property solutions across the country.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link href="/properties">
            <Button className="rounded-full font-outfit">Explore Properties</Button>
          </Link>
          <Link href="/contact">
            <Button variant="outline" className="rounded-full font-outfit">
              Contact Us
            </Button>
          </Link>
        </div>
      </div>
      <div className="relative">
        <div className="overflow-hidden rounded-3xl shadow-xl">
          <Image
            src="/about03.jpg"
            alt="EstateNigeria Team"
            width={600}
            height={400}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute -bottom-6 -right-6 hidden rounded-xl bg-primary p-6 text-primary-foreground shadow-lg md:block">
          <p className="font-outfit text-2xl font-bold">15+</p>
          <p className="text-sm">Years of Excellence</p>
        </div>
      </div>
    </div>
  </div>
</section>
        {/* Our Story Section */}
        <section className="py-16 md:py-24">
          <div className="container">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary">Our Story</div>
              <h2 className="mt-4 font-outfit text-3xl font-bold tracking-tight sm:text-4xl">From Vision to Reality</h2>
              <p className="mt-6 text-muted-foreground">
                EstateNigeria was founded with a simple yet powerful vision: to transform the Nigerian real estate
                landscape by providing transparent, reliable, and exceptional property solutions. What began as a small
                team of passionate real estate professionals has grown into Nigeria's most trusted property company.
              </p>
            </div>

            <div className="mt-16 grid gap-8 md:grid-cols-3">
              <Card className="overflow-hidden rounded-3xl border-none shadow-md">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Calendar className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-outfit text-xl font-semibold">2008</h3>
                  <p className="mt-2 text-muted-foreground">
                    EstateNigeria was founded in Lagos by a team of real estate visionaries with a mission to
                    revolutionize the Nigerian property market.
                  </p>
                </CardContent>
              </Card>

              <Card className="overflow-hidden rounded-3xl border-none shadow-md">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Calendar className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-outfit text-xl font-semibold">2013</h3>
                  <p className="mt-2 text-muted-foreground">
                    Expanded operations to Abuja and Port Harcourt, establishing EstateNigeria as a national real estate
                    leader with a growing portfolio of premium properties.
                  </p>
                </CardContent>
              </Card>

              <Card className="overflow-hidden rounded-3xl border-none shadow-md">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Calendar className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-outfit text-xl font-semibold">2023</h3>
                  <p className="mt-2 text-muted-foreground">
                    Today, EstateNigeria is the country's premier real estate company, with a network of over 1,000
                    agents and a track record of excellence in property sales and management.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Mission and Vision */}
        <section className="bg-muted/30 py-16 md:py-24">
          <div className="container">
            <div className="grid gap-8 md:grid-cols-2">
              <Card className="overflow-hidden rounded-3xl border-none shadow-md">
                <CardContent className="p-8">
                  <h3 className="font-outfit text-2xl font-bold">Our Mission</h3>
                  <p className="mt-4 text-muted-foreground">
                    To provide exceptional real estate solutions that exceed client expectations, delivered with
                    integrity, transparency, and a commitment to excellence. We strive to make property ownership and
                    investment accessible to all Nigerians through innovative approaches and personalized service.
                  </p>
                  <div className="mt-6 space-y-4">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="mt-1 h-5 w-5 text-primary" />
                      <div>
                        <h4 className="font-outfit font-medium">Client-Centered Approach</h4>
                        <p className="text-sm text-muted-foreground">
                          We put our clients' needs first, providing personalized solutions for every property journey.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="mt-1 h-5 w-5 text-primary" />
                      <div>
                        <h4 className="font-outfit font-medium">Integrity in Every Transaction</h4>
                        <p className="text-sm text-muted-foreground">
                          We uphold the highest ethical standards in all our business dealings.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="mt-1 h-5 w-5 text-primary" />
                      <div>
                        <h4 className="font-outfit font-medium">Innovation and Excellence</h4>
                        <p className="text-sm text-muted-foreground">
                          We continuously innovate to deliver exceptional real estate experiences.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="overflow-hidden rounded-3xl border-none shadow-md">
                <CardContent className="p-8">
                  <h3 className="font-outfit text-2xl font-bold">Our Vision</h3>
                  <p className="mt-4 text-muted-foreground">
                    To be the undisputed leader in Nigerian real estate, recognized for transforming the property
                    landscape through innovation, integrity, and exceptional service. We envision a future where every
                    Nigerian has access to quality housing and investment opportunities that enhance their quality of
                    life.
                  </p>
                  <div className="mt-6 space-y-4">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="mt-1 h-5 w-5 text-primary" />
                      <div>
                        <h4 className="font-outfit font-medium">Market Leadership</h4>
                        <p className="text-sm text-muted-foreground">
                          Setting the standard for excellence in Nigerian real estate.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="mt-1 h-5 w-5 text-primary" />
                      <div>
                        <h4 className="font-outfit font-medium">National Impact</h4>
                        <p className="text-sm text-muted-foreground">
                          Expanding our reach to serve communities across Nigeria.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="mt-1 h-5 w-5 text-primary" />
                      <div>
                        <h4 className="font-outfit font-medium">Technological Advancement</h4>
                        <p className="text-sm text-muted-foreground">
                          Leveraging technology to enhance the property experience.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-16 md:py-24">
          <div className="container">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary">Core Values</div>
              <h2 className="mt-4 font-outfit text-3xl font-bold tracking-tight sm:text-4xl">What Drives Us</h2>
              <p className="mt-6 text-muted-foreground">
                Our core values are the foundation of everything we do at EstateNigeria. They guide our decisions, shape
                our culture, and define our approach to serving our clients and communities.
              </p>
            </div>

            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <Card className="overflow-hidden rounded-3xl border-none shadow-md transition-all hover:-translate-y-1 hover:shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <Award className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-outfit text-xl font-semibold">Excellence</h3>
                  <p className="mt-2 text-muted-foreground">
                    We strive for excellence in every aspect of our business, from property selection to client service.
                  </p>
                </CardContent>
              </Card>

              <Card className="overflow-hidden rounded-3xl border-none shadow-md transition-all hover:-translate-y-1 hover:shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-outfit text-xl font-semibold">Integrity</h3>
                  <p className="mt-2 text-muted-foreground">
                    We conduct our business with the highest ethical standards, ensuring transparency and honesty in all
                    interactions.
                  </p>
                </CardContent>
              </Card>

              <Card className="overflow-hidden rounded-3xl border-none shadow-md transition-all hover:-translate-y-1 hover:shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <Building className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-outfit text-xl font-semibold">Innovation</h3>
                  <p className="mt-2 text-muted-foreground">
                    We embrace innovation and continuously seek new ways to improve the real estate experience for our
                    clients.
                  </p>
                </CardContent>
              </Card>

              <Card className="overflow-hidden rounded-3xl border-none shadow-md transition-all hover:-translate-y-1 hover:shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <MapPin className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-outfit text-xl font-semibold">Community</h3>
                  <p className="mt-2 text-muted-foreground">
                    We are committed to making a positive impact in the communities where we operate, contributing to
                    their growth and development.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Leadership Team */}
        <section className="bg-muted/30 py-16 md:py-24">
          <div className="container">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary">Our Team</div>
              <h2 className="mt-4 font-outfit text-3xl font-bold tracking-tight sm:text-4xl">Meet Our Leadership</h2>
              <p className="mt-6 text-muted-foreground">
                Our experienced team of real estate professionals is dedicated to providing exceptional service and
                expertise to our clients.
              </p>
            </div>

            <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <Card className="overflow-hidden rounded-3xl border-none shadow-md transition-all hover:-translate-y-1 hover:shadow-lg">
                <div className="aspect-square overflow-hidden">
                  <Image
                    src="/team01.jpg"
                    alt="Oluwaseun Adeyemi"
                    width={400}
                    height={400}
                    className="h-full w-full object-cover transition-transform hover:scale-105"
                  />
                </div>
                <CardContent className="p-6 text-center">
                  <h3 className="font-outfit text-xl font-semibold">Oluwaseun Adeyemi</h3>
                  <p className="mt-1 text-primary">CEO & Founder</p>
                  <p className="mt-3 text-sm text-muted-foreground">
                    With over 20 years in real estate, Oluwaseun has led EstateNigeria to become a market leader.
                  </p>
                </CardContent>
              </Card>

              <Card className="overflow-hidden rounded-3xl border-none shadow-md transition-all hover:-translate-y-1 hover:shadow-lg">
                <div className="aspect-square overflow-hidden">
                  <Image
                    src="/team02.jpg"
                    alt="Chioma Okonkwo"
                    width={400}
                    height={400}
                    className="h-full w-full object-cover transition-transform hover:scale-105"
                  />
                </div>
                <CardContent className="p-6 text-center">
                  <h3 className="font-outfit text-xl font-semibold">Chioma Gates</h3>
                  <p className="mt-1 text-primary">Chief Operations Officer</p>
                  <p className="mt-3 text-sm text-muted-foreground">
                    Chioma oversees all operational aspects of EstateNigeria, ensuring excellence in service delivery.
                  </p>
                </CardContent>
              </Card>

              <Card className="overflow-hidden rounded-3xl border-none shadow-md transition-all hover:-translate-y-1 hover:shadow-lg">
                <div className="aspect-square overflow-hidden">
                  <Image
                    src="/team03.jpg"
                    alt="Ibrahim Bello"
                    width={400}
                    height={400}
                    className="h-full w-full object-cover transition-transform hover:scale-105"
                  />
                </div>
                <CardContent className="p-6 text-center">
                  <h3 className="font-outfit text-xl font-semibold">Ibrahim Bello</h3>
                  <p className="mt-1 text-primary">Head of Property Acquisitions</p>
                  <p className="mt-3 text-sm text-muted-foreground">
                    Ibrahim leads our property acquisition team, sourcing the finest properties across Nigeria.
                  </p>
                </CardContent>
              </Card>

              <Card className="overflow-hidden rounded-3xl border-none shadow-md transition-all hover:-translate-y-1 hover:shadow-lg">
                <div className="aspect-square overflow-hidden">
                  <Image
                    src="/team04.jpg"
                    alt="Amara Nwosu"
                    width={400}
                    height={400}
                    className="h-full w-full object-cover transition-transform hover:scale-105"
                  />
                </div>
                <CardContent className="p-6 text-center">
                  <h3 className="font-outfit text-xl font-semibold">Amina Danjuma</h3>
                  <p className="mt-1 text-primary">Director of Marketing</p>
                  <p className="mt-3 text-sm text-muted-foreground">
                    Amara drives our marketing strategies, ensuring our properties reach the right audience.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Achievements */}
        <section className="py-16 md:py-24">
          <div className="container">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary">Achievements</div>
              <h2 className="mt-4 font-outfit text-3xl font-bold tracking-tight sm:text-4xl">Our Track Record</h2>
              <p className="mt-6 text-muted-foreground">
                Over the years, EstateNigeria has achieved significant milestones and received recognition for our
                commitment to excellence in real estate.
              </p>
            </div>

            <div className="mt-16 grid gap-8 md:grid-cols-2">
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Award className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-outfit text-xl font-semibold">Real Estate Company of the Year</h3>
                    <p className="mt-2 text-muted-foreground">
                      Awarded by the Nigerian Property Awards for three consecutive years (2020-2022).
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Award className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-outfit text-xl font-semibold">Best Luxury Property Portfolio</h3>
                    <p className="mt-2 text-muted-foreground">
                      Recognized for our exceptional collection of luxury properties across Nigeria.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Award className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-outfit text-xl font-semibold">Excellence in Customer Service</h3>
                    <p className="mt-2 text-muted-foreground">
                      Awarded for our commitment to providing exceptional client experiences.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Award className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-outfit text-xl font-semibold">Most Innovative Real Estate Platform</h3>
                    <p className="mt-2 text-muted-foreground">
                      Recognized for our technology-driven approach to real estate services.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Award className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-outfit text-xl font-semibold">Top Real Estate Employer</h3>
                    <p className="mt-2 text-muted-foreground">
                      Named one of the best companies to work for in the Nigerian real estate sector.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Award className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-outfit text-xl font-semibold">Community Impact Award</h3>
                    <p className="mt-2 text-muted-foreground">
                      Recognized for our contributions to community development and affordable housing initiatives.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-primary py-16 text-primary-foreground md:py-24">
          <div className="container">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="font-outfit text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                Join Us on Our Journey
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-primary-foreground/80 md:text-lg">
                Whether you're looking to buy, sell, or invest in Nigerian real estate, or join our team of
                professionals, we invite you to be part of the EstateNigeria story.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link href="/properties">
                  <Button size="lg" variant="secondary" className="rounded-full font-outfit">
                    Explore Properties
                  </Button>
                </Link>
                <Link href="/careers">
                  <Button
                    size="lg"
                    variant="outline"
                    className="rounded-full border-primary-foreground/20 font-outfit text-primary-foreground hover:bg-primary-foreground/10"
                  >
                    Join Our Team
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <MainFooter />
    </div>
  )
}
