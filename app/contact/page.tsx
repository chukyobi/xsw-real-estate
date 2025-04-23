import { MainNavigation } from "@/components/navigation/main-navigation"
import { MainFooter } from "@/components/navigation/main-footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { MapPin, Phone, Mail, Clock, MessageSquare } from "lucide-react"
import { FaWhatsapp } from "react-icons/fa"
import Image from "next/image"

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <MainNavigation />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-muted/30 py-16 md:py-24">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-primary/10 blur-3xl"></div>
            <div className="absolute -bottom-10 -left-10 h-64 w-64 rounded-full bg-primary/10 blur-3xl"></div>
          </div>
          <div className="container relative">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="font-outfit text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">Get In Touch</h1>
              <p className="mt-6 text-lg text-muted-foreground">
                We're here to help you with any questions about our properties, services, or career opportunities
              </p>
            </div>
          </div>
        </section>

        {/* Contact Options */}
        <section className="py-16">
          <div className="container">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              <Card className="group overflow-hidden rounded-3xl border-none shadow-md transition-all hover:-translate-y-1 hover:shadow-lg">
                <CardContent className="flex flex-col items-center p-6 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary transition-transform group-hover:scale-110">
                    <Phone className="h-8 w-8" />
                  </div>
                  <h3 className="font-outfit text-xl font-semibold">Call Us</h3>
                  <p className="mt-2 text-muted-foreground">Speak directly with our team</p>
                  <p className="mt-4 font-medium">+234 800 123 4567</p>
                  <Button variant="outline" className="mt-4 w-full rounded-full">
                    Call Now
                  </Button>
                </CardContent>
              </Card>

              <Card className="group overflow-hidden rounded-3xl border-none shadow-md transition-all hover:-translate-y-1 hover:shadow-lg">
                <CardContent className="flex flex-col items-center p-6 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10 text-green-500 transition-transform group-hover:scale-110">
                    <FaWhatsapp className="h-8 w-8" />
                  </div>
                  <h3 className="font-outfit text-xl font-semibold">WhatsApp</h3>
                  <p className="mt-2 text-muted-foreground">Chat with us on WhatsApp</p>
                  <p className="mt-4 font-medium">+234 800 123 4567</p>
                  <Button
                    variant="outline"
                    className="mt-4 w-full rounded-full bg-green-500 text-white hover:bg-green-600"
                  >
                    WhatsApp Us
                  </Button>
                </CardContent>
              </Card>

              <Card className="group overflow-hidden rounded-3xl border-none shadow-md transition-all hover:-translate-y-1 hover:shadow-lg">
                <CardContent className="flex flex-col items-center p-6 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary transition-transform group-hover:scale-110">
                    <Mail className="h-8 w-8" />
                  </div>
                  <h3 className="font-outfit text-xl font-semibold">Email Us</h3>
                  <p className="mt-2 text-muted-foreground">Send us an email anytime</p>
                  <p className="mt-4 font-medium">info@estateNigeria.com</p>
                  <Button variant="outline" className="mt-4 w-full rounded-full">
                    Send Email
                  </Button>
                </CardContent>
              </Card>

              <Card className="group overflow-hidden rounded-3xl border-none shadow-md transition-all hover:-translate-y-1 hover:shadow-lg">
                <CardContent className="flex flex-col items-center p-6 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary transition-transform group-hover:scale-110">
                    <MapPin className="h-8 w-8" />
                  </div>
                  <h3 className="font-outfit text-xl font-semibold">Visit Us</h3>
                  <p className="mt-2 text-muted-foreground">Come to our office</p>
                  <p className="mt-4 font-medium">Victoria Island, Lagos</p>
                  <Button variant="outline" className="mt-4 w-full rounded-full">
                    Get Directions
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact Form and Map */}
        <section className="py-16 bg-muted/30">
          <div className="container">
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <h2 className="font-outfit text-3xl font-bold tracking-tight">Send Us a Message</h2>
                <p className="mt-2 text-muted-foreground">
                  Fill out the form below and our team will get back to you as soon as possible
                </p>

                <Tabs defaultValue="general" className="mt-8">
                  <TabsList className="mb-6">
                    <TabsTrigger value="general">General Inquiry</TabsTrigger>
                    <TabsTrigger value="property">Property Inquiry</TabsTrigger>
                    <TabsTrigger value="career">Career Inquiry</TabsTrigger>
                  </TabsList>
                  <TabsContent value="general">
                    <form className="space-y-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="name" className="mb-2 block text-sm font-medium">
                            Full Name
                          </label>
                          <Input id="name" placeholder="John Doe" />
                        </div>
                        <div>
                          <label htmlFor="email" className="mb-2 block text-sm font-medium">
                            Email Address
                          </label>
                          <Input id="email" type="email" placeholder="john@example.com" />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="subject" className="mb-2 block text-sm font-medium">
                          Subject
                        </label>
                        <Input id="subject" placeholder="How can we help you?" />
                      </div>
                      <div>
                        <label htmlFor="message" className="mb-2 block text-sm font-medium">
                          Message
                        </label>
                        <Textarea id="message" placeholder="Your message here..." rows={5} />
                      </div>
                      <Button className="w-full rounded-full">Send Message</Button>
                    </form>
                  </TabsContent>
                  <TabsContent value="property">
                    <form className="space-y-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="name" className="mb-2 block text-sm font-medium">
                            Full Name
                          </label>
                          <Input id="name" placeholder="John Doe" />
                        </div>
                        <div>
                          <label htmlFor="email" className="mb-2 block text-sm font-medium">
                            Email Address
                          </label>
                          <Input id="email" type="email" placeholder="john@example.com" />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="property" className="mb-2 block text-sm font-medium">
                          Property of Interest
                        </label>
                        <Input id="property" placeholder="Enter property name or ID" />
                      </div>
                      <div>
                        <label htmlFor="message" className="mb-2 block text-sm font-medium">
                          Questions or Comments
                        </label>
                        <Textarea id="message" placeholder="Your questions about the property..." rows={5} />
                      </div>
                      <Button className="w-full rounded-full">Send Inquiry</Button>
                    </form>
                  </TabsContent>
                  <TabsContent value="career">
                    <form className="space-y-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="name" className="mb-2 block text-sm font-medium">
                            Full Name
                          </label>
                          <Input id="name" placeholder="John Doe" />
                        </div>
                        <div>
                          <label htmlFor="email" className="mb-2 block text-sm font-medium">
                            Email Address
                          </label>
                          <Input id="email" type="email" placeholder="john@example.com" />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="position" className="mb-2 block text-sm font-medium">
                          Position of Interest
                        </label>
                        <Input id="position" placeholder="Enter job title" />
                      </div>
                      <div>
                        <label htmlFor="resume" className="mb-2 block text-sm font-medium">
                          Resume/CV
                        </label>
                        <Input id="resume" type="file" />
                      </div>
                      <div>
                        <label htmlFor="message" className="mb-2 block text-sm font-medium">
                          Cover Letter
                        </label>
                        <Textarea id="message" placeholder="Tell us about yourself..." rows={5} />
                      </div>
                      <Button className="w-full rounded-full">Submit Application</Button>
                    </form>
                  </TabsContent>
                </Tabs>
              </div>

              <div className="space-y-6">
                <div className="overflow-hidden rounded-3xl">
                  <Image
                    src="/map-placeholder.jpg"
                    alt="Office Location Map"
                    width={800}
                    height={600}
                    className="h-[400px] w-full object-cover"
                  />
                </div>

                <Card className="overflow-hidden rounded-3xl border-none shadow-md">
                  <CardContent className="p-6">
                    <h3 className="font-outfit text-xl font-semibold">Our Office</h3>
                    <div className="mt-4 space-y-4">
                      <div className="flex items-start gap-3">
                        <MapPin className="mt-1 h-5 w-5 text-primary" />
                        <div>
                          <p className="font-medium">Head Office</p>
                          <p className="text-muted-foreground">
                            123 Victoria Island Boulevard, Victoria Island, Lagos, Nigeria
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Clock className="mt-1 h-5 w-5 text-primary" />
                        <div>
                          <p className="font-medium">Business Hours</p>
                          <p className="text-muted-foreground">Monday - Friday: 9:00 AM - 6:00 PM</p>
                          <p className="text-muted-foreground">Saturday: 10:00 AM - 4:00 PM</p>
                          <p className="text-muted-foreground">Sunday: Closed</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <MessageSquare className="mt-1 h-5 w-5 text-primary" />
                        <div>
                          <p className="font-medium">Live Chat</p>
                          <p className="text-muted-foreground">
                            Our live chat support is available during business hours
                          </p>
                          <Button variant="link" className="mt-1 h-auto p-0 text-primary">
                            Start Chat
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16">
          <div className="container">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="font-outfit text-3xl font-bold tracking-tight">Frequently Asked Questions</h2>
              <p className="mt-4 text-muted-foreground">
                Find answers to common questions about our services and properties
              </p>
            </div>

            <div className="mt-12 mx-auto max-w-3xl">
              <Card className="overflow-hidden rounded-3xl border-none shadow-md">
                <CardContent className="p-6">
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                      <AccordionTrigger className="text-left font-outfit text-lg font-semibold">
                        How do I schedule a property viewing?
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        You can schedule a property viewing by contacting our agents directly through the property
                        listing page, calling our office, or using the contact form on this page. Our team will promptly
                        arrange a convenient time for you to visit the property.
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                      <AccordionTrigger className="text-left font-outfit text-lg font-semibold">
                        What documents do I need to purchase a property?
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        Required documents typically include valid identification (National ID, International Passport,
                        or Driver's License), proof of income (bank statements, tax returns), and in some cases, proof
                        of address. For corporate purchases, you'll need company registration documents. Our agents will
                        guide you through the specific requirements for your situation.
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                      <AccordionTrigger className="text-left font-outfit text-lg font-semibold">
                        How do I become an agent with EstateNigeria?
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        To become an agent, visit our Careers page and apply for an agent position, or register directly
                        through our Agent Portal. You'll need to complete our training program and meet our
                        requirements. We offer comprehensive training, marketing support, and competitive commission
                        structures for our agents.
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-4">
                      <AccordionTrigger className="text-left font-outfit text-lg font-semibold">
                        What areas do you cover in Nigeria?
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        We currently cover major cities including Lagos, Abuja, Port Harcourt, and Ibadan, with plans to
                        expand to other regions soon. Our extensive network of agents allows us to provide comprehensive
                        coverage and local expertise in these areas.
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-5">
                      <AccordionTrigger className="text-left font-outfit text-lg font-semibold">
                        How long does the property purchase process take?
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        The timeline varies depending on several factors, including property type, location, and
                        financing arrangements. Typically, the process takes between 30-90 days from offer acceptance to
                        closing. Our experienced agents work diligently to ensure a smooth and efficient transaction
                        process.
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-6">
                      <AccordionTrigger className="text-left font-outfit text-lg font-semibold">
                        Do you offer property management services?
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        Yes, we offer comprehensive property management services for landlords and property investors.
                        Our services include tenant screening, rent collection, maintenance coordination, and regular
                        property inspections. Contact our property management team for more details.
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <MainFooter />
    </div>
  )
}
