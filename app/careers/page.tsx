import { MainNavigation } from "@/components/navigation/main-navigation"
import { MainFooter } from "@/components/navigation/main-footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { FaBriefcase, FaGraduationCap, FaUsers, FaChartLine, FaHandshake } from "react-icons/fa"

export default function CareersPage() {
  // Mock job listings
  const jobListings = [
    {
      id: 1,
      title: "Senior Real Estate Agent",
      location: "Lagos, Nigeria",
      type: "Full-time",
      department: "Sales",
      description: "We're looking for experienced real estate agents to join our growing team in Lagos.",
    },
    {
      id: 2,
      title: "Marketing Specialist",
      location: "Abuja, Nigeria",
      type: "Full-time",
      department: "Marketing",
      description: "Join our marketing team to help promote our premium properties across Nigeria.",
    },
    {
      id: 3,
      title: "Property Manager",
      location: "Port Harcourt, Nigeria",
      type: "Full-time",
      department: "Operations",
      description: "Manage our portfolio of luxury properties in Port Harcourt and surrounding areas.",
    },
    {
      id: 4,
      title: "Customer Service Representative",
      location: "Lagos, Nigeria",
      type: "Full-time",
      department: "Customer Support",
      description: "Provide exceptional support to our clients and help them find their dream properties.",
    },
    {
      id: 5,
      title: "Real Estate Analyst",
      location: "Remote",
      type: "Full-time",
      department: "Research",
      description: "Analyze market trends and provide insights to help guide our property acquisition strategy.",
    },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <MainNavigation />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-muted/30 py-16 md:py-24">
          <div className="mx-auto max-w-[1400px] px-4">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary">Careers</div>
              <h1 className="mt-4 font-outfit text-4xl font-bold tracking-tight sm:text-5xl">
                Join Our Team of Real Estate Professionals
              </h1>
              <p className="mt-6 text-lg text-muted-foreground">
                Build your career with Nigeria's leading real estate company and help clients find their dream
                properties.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link href="#open-positions">
                  <Button className="rounded-full font-outfit">View Open Positions</Button>
                </Link>
                <Link href="/contact">
                  <Button variant="outline" className="rounded-full font-outfit">
                    Contact Recruitment
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Why Join Us Section */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-[1400px] px-4">
            <div className="mb-12 text-center">
              <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary">Why Join Us</div>
              <h2 className="mt-4 font-outfit text-3xl font-bold tracking-tight sm:text-4xl">
                Benefits of Working at EstateNigeria
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                We offer a dynamic work environment with opportunities for growth and development
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              <Card className="overflow-hidden rounded-3xl border-none shadow-md transition-all hover:-translate-y-1 hover:shadow-lg">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <FaChartLine className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-outfit text-xl font-semibold">Competitive Compensation</h3>
                  <p className="mt-2 text-muted-foreground">
                    We offer attractive salaries, commissions, and bonuses based on performance.
                  </p>
                </CardContent>
              </Card>

              <Card className="overflow-hidden rounded-3xl border-none shadow-md transition-all hover:-translate-y-1 hover:shadow-lg">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <FaGraduationCap className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-outfit text-xl font-semibold">Professional Development</h3>
                  <p className="mt-2 text-muted-foreground">
                    Continuous learning opportunities, training programs, and career advancement paths.
                  </p>
                </CardContent>
              </Card>

              <Card className="overflow-hidden rounded-3xl border-none shadow-md transition-all hover:-translate-y-1 hover:shadow-lg">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <FaUsers className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-outfit text-xl font-semibold">Collaborative Culture</h3>
                  <p className="mt-2 text-muted-foreground">
                    Work with a diverse team of professionals in a supportive and inclusive environment.
                  </p>
                </CardContent>
              </Card>

              <Card className="overflow-hidden rounded-3xl border-none shadow-md transition-all hover:-translate-y-1 hover:shadow-lg">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <FaHandshake className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-outfit text-xl font-semibold">Work-Life Balance</h3>
                  <p className="mt-2 text-muted-foreground">
                    Flexible work arrangements and policies that support your personal well-being.
                  </p>
                </CardContent>
              </Card>

              <Card className="overflow-hidden rounded-3xl border-none shadow-md transition-all hover:-translate-y-1 hover:shadow-lg">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <FaBriefcase className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-outfit text-xl font-semibold">Industry Leadership</h3>
                  <p className="mt-2 text-muted-foreground">
                    Be part of Nigeria's premier real estate company and work with premium properties.
                  </p>
                </CardContent>
              </Card>

              <Card className="overflow-hidden rounded-3xl border-none shadow-md transition-all hover:-translate-y-1 hover:shadow-lg">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <FaChartLine className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-outfit text-xl font-semibold">Growth Opportunities</h3>
                  <p className="mt-2 text-muted-foreground">
                    Expand your skills and advance your career in a rapidly growing company.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Open Positions Section */}
        <section id="open-positions" className="bg-muted/30 py-16 md:py-24">
          <div className="mx-auto max-w-[1400px] px-4">
            <div className="mb-12 text-center">
              <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary">Open Positions</div>
              <h2 className="mt-4 font-outfit text-3xl font-bold tracking-tight sm:text-4xl">Current Job Openings</h2>
              <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                Explore our available positions and find the perfect role for your skills and experience
              </p>
            </div>

            <div className="grid gap-6">
              {jobListings.map((job) => (
                <Card
                  key={job.id}
                  className="overflow-hidden rounded-3xl border-none shadow-md transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <CardContent className="p-6">
                    <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                      <div>
                        <h3 className="font-outfit text-xl font-semibold">{job.title}</h3>
                        <div className="mt-2 flex flex-wrap gap-2 text-sm text-muted-foreground">
                          <span>{job.location}</span>
                          <span>•</span>
                          <span>{job.type}</span>
                          <span>•</span>
                          <span>{job.department}</span>
                        </div>
                        <p className="mt-2 text-muted-foreground">{job.description}</p>
                      </div>
                      <div className="flex-shrink-0">
                        <Link href={`/careers/${job.id}`}>
                          <Button className="rounded-full font-outfit">Apply Now</Button>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Application Process Section - Animated Roadmap */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-[1400px] px-4">
            <div className="mb-12 text-center">
              <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary">How to Apply</div>
              <h2 className="mt-4 font-outfit text-3xl font-bold tracking-tight sm:text-4xl">
                Our Application Process
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                Learn about our recruitment process and what to expect when you apply
              </p>
            </div>

            <div className="application-roadmap mx-auto max-w-4xl">
              <div className="relative">
                {/* Connecting line */}
                <div className="absolute left-1/2 top-0 h-full w-1 -translate-x-1/2 bg-gradient-to-b from-primary/20 via-primary/50 to-primary/20"></div>

                {/* Step 1 */}
                <div className="roadmap-step mb-16 flex flex items-center">
                  <div className="w-1/2 pr-8 text-right">
                    <div className="roadmap-content">
                      <h3 className="font-outfit text-xl font-semibold">Online Application</h3>
                      <p className="mt-2 text-muted-foreground">
                        Submit your application through our careers portal with your resume and cover letter.
                      </p>
                    </div>
                  </div>
                  <div className="flex w-0 flex-1 items-center justify-center">
                    <div className="roadmap-node flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-white">
                      1
                    </div>
                  </div>
                  <div className="w-1/2 pl-8"></div>
                </div>

                {/* Step 2 */}
                <div className="roadmap-step mb-16 flex flex-row-reverse items-center">
                  <div className="w-1/2 pl-8 text-left">
                    <div className="roadmap-content">
                      <h3 className="font-outfit text-xl font-semibold">Initial Screening</h3>
                      <p className="mt-2 text-muted-foreground">
                        Our recruitment team will review your application and contact qualified candidates.
                      </p>
                    </div>
                  </div>
                  <div className="flex w-0 flex-1 items-center justify-center">
                    <div className="roadmap-node flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-white">
                      2
                    </div>
                  </div>
                  <div className="w-1/2 pr-8"></div>
                </div>

                {/* Step 3 */}
                <div className="roadmap-step mb-16 flex items-center">
                  <div className="w-1/2 pr-8 text-right">
                    <div className="roadmap-content">
                      <h3 className="font-outfit text-xl font-semibold">Interviews</h3>
                      <p className="mt-2 text-muted-foreground">
                        Participate in interviews with hiring managers and potential team members.
                      </p>
                    </div>
                  </div>
                  <div className="flex w-0 flex-1 items-center justify-center">
                    <div className="roadmap-node flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-white">
                      3
                    </div>
                  </div>
                  <div className="w-1/2 pl-8"></div>
                </div>

                {/* Step 4 */}
                <div className="roadmap-step flex flex-row-reverse items-center">
                  <div className="w-1/2 pl-8 text-left">
                    <div className="roadmap-content">
                      <h3 className="font-outfit text-xl font-semibold">Job Offer</h3>
                      <p className="mt-2 text-muted-foreground">
                        Successful candidates will receive a job offer and onboarding information.
                      </p>
                    </div>
                  </div>
                  <div className="flex w-0 flex-1 items-center justify-center">
                    <div className="roadmap-node flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-white">
                      4
                    </div>
                  </div>
                  <div className="w-1/2 pr-8"></div>
                </div>
              </div>
            </div>

            <div className="mt-12 text-center">
              <p className="mb-6 text-muted-foreground">
                Don't see a position that matches your skills? Send us your resume for future opportunities.
              </p>
              <Link href="/contact">
                <Button className="rounded-full font-outfit">Contact Recruitment Team</Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <MainFooter />
    </div>
  )
}
