import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react"
import { Button } from "@/components/ui/button"

// Mock data for team members
const teamMembers = [
  {
    id: 1,
    name: "Oluwaseun Adeyemi",
    position: "CEO & Founder",
    bio: "With over 20 years in real estate, Oluwaseun has led EstateNigeria to become a market leader.",
    image: "/placeholder.svg?height=400&width=400",
    social: {
      linkedin: "#",
      twitter: "#",
      facebook: "#",
      instagram: "#",
    },
  },
  {
    id: 2,
    name: "Chioma Okonkwo",
    position: "Chief Operations Officer",
    bio: "Chioma oversees all operational aspects of EstateNigeria, ensuring excellence in service delivery.",
    image: "/placeholder.svg?height=400&width=400",
    social: {
      linkedin: "#",
      twitter: "#",
      facebook: "#",
      instagram: "#",
    },
  },
  {
    id: 3,
    name: "Ibrahim Bello",
    position: "Head of Property Acquisitions",
    bio: "Ibrahim leads our property acquisition team, sourcing the finest properties across Nigeria.",
    image: "/placeholder.svg?height=400&width=400",
    social: {
      linkedin: "#",
      twitter: "#",
      facebook: "#",
      instagram: "#",
    },
  },
  {
    id: 4,
    name: "Amara Nwosu",
    position: "Director of Marketing",
    bio: "Amara drives our marketing strategies, ensuring our properties reach the right audience.",
    image: "/placeholder.svg?height=400&width=400",
    social: {
      linkedin: "#",
      twitter: "#",
      facebook: "#",
      instagram: "#",
    },
  },
]

export function TeamSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="mb-12 text-center">
          <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary">Our Team</div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Meet Our Leadership</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-lg">
            Our experienced team of real estate professionals is dedicated to providing exceptional service and
            expertise
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member) => (
            <Card key={member.id} className="overflow-hidden">
              <div className="aspect-square overflow-hidden">
                <Image
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  width={400}
                  height={400}
                  className="h-full w-full object-cover transition-transform hover:scale-105"
                />
              </div>
              <CardContent className="p-6 text-center">
                <h3 className="text-xl font-semibold">{member.name}</h3>
                <p className="mt-1 text-sm text-primary">{member.position}</p>
                <p className="mt-3 text-sm text-muted-foreground">{member.bio}</p>
                <div className="mt-4 flex justify-center space-x-3">
                  <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                    <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                      <Linkedin className="h-4 w-4" />
                    </a>
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                    <a href={member.social.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                      <Twitter className="h-4 w-4" />
                    </a>
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                    <a href={member.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                      <Facebook className="h-4 w-4" />
                    </a>
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                    <a href={member.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                      <Instagram className="h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
