import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Quote } from "lucide-react"

// Mock data for testimonials
const testimonials = [
  {
    id: 1,
    name: "Adebayo Johnson",
    position: "Property Investor",
    testimonial:
      "EstateNigeria helped me find the perfect investment property in Lagos. Their market knowledge and professional service exceeded my expectations.",
    image: "/placeholder.svg?height=100&width=100",
  },
  {
    id: 2,
    name: "Ngozi Okafor",
    position: "First-time Homebuyer",
    testimonial:
      "As a first-time homebuyer, I was nervous about the process. The team at EstateNigeria guided me every step of the way, making it smooth and stress-free.",
    image: "/placeholder.svg?height=100&width=100",
  },
  {
    id: 3,
    name: "Mohammed Ibrahim",
    position: "Business Owner",
    testimonial:
      "Finding the right commercial space for my business was crucial. EstateNigeria understood my needs and found me the perfect location that has helped my business thrive.",
    image: "/placeholder.svg?height=100&width=100",
  },
]

export function TestimonialsSection() {
  return (
    <section className="bg-muted/30 py-16 md:py-24">
      <div className="container">
        <div className="mb-12 text-center">
          <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary">Testimonials</div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">What Our Clients Say</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-lg">
            Don't just take our word for it - hear from some of our satisfied clients
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="h-full">
              <CardContent className="flex h-full flex-col p-6">
                <Quote className="h-8 w-8 text-primary/40" />
                <p className="mt-4 flex-1 text-muted-foreground">"{testimonial.testimonial}"</p>
                <div className="mt-6 flex items-center">
                  <div className="h-12 w-12 overflow-hidden rounded-full">
                    <Image
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      width={100}
                      height={100}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="ml-4">
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.position}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
