"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Search, Plus, ArrowRight, Phone, Mail, Calendar } from "lucide-react"
import gsap from "gsap"

// Mock data for clients
const clients = [
  {
    id: 1,
    name: "Adebayo Johnson",
    email: "adebayo@example.com",
    phone: "+234 800 123 4567",
    status: "lead",
    interest: "3-bedroom apartment in Lekki",
    budget: "₦80,000,000 - ₦120,000,000",
    lastContact: "2 days ago",
    nextFollowUp: "Tomorrow",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 2,
    name: "Ngozi Okafor",
    email: "ngozi@example.com",
    phone: "+234 800 987 6543",
    status: "active",
    interest: "Commercial property in Victoria Island",
    budget: "₦150,000,000 - ₦200,000,000",
    lastContact: "Yesterday",
    nextFollowUp: "Next week",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 3,
    name: "Mohammed Ibrahim",
    email: "mohammed@example.com",
    phone: "+234 800 456 7890",
    status: "active",
    interest: "Land in Abuja",
    budget: "₦50,000,000 - ₦75,000,000",
    lastContact: "1 week ago",
    nextFollowUp: "Today",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 4,
    name: "Chioma Eze",
    email: "chioma@example.com",
    phone: "+234 800 789 0123",
    status: "closed",
    interest: "Luxury villa in Banana Island",
    budget: "₦350,000,000 - ₦450,000,000",
    lastContact: "3 days ago",
    nextFollowUp: "N/A",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 5,
    name: "Oluwaseun Adeyemi",
    email: "oluwaseun@example.com",
    phone: "+234 800 234 5678",
    status: "lead",
    interest: "2-bedroom apartment in Ikeja",
    budget: "₦45,000,000 - ₦60,000,000",
    lastContact: "5 days ago",
    nextFollowUp: "In 3 days",
    avatar: "/placeholder.svg?height=40&width=40",
  },
]

export function AgentClients() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredClients, setFilteredClients] = useState(clients)

  const pageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate heading
      gsap.fromTo(".clients-heading", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" })

      // Animate search and add button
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

      // Animate client cards
      gsap.fromTo(
        ".client-card",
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
    // Filter clients based on search term
    const filtered = clients.filter((client) => {
      return (
        client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.interest.toLowerCase().includes(searchTerm.toLowerCase())
      )
    })

    setFilteredClients(filtered)
  }, [searchTerm])

  return (
    <div ref={pageRef} className="space-y-8">
      <div className="clients-heading">
        <h2 className="font-outfit text-3xl font-bold tracking-tight">Clients</h2>
        <p className="text-muted-foreground">Manage your client relationships and leads</p>
      </div>

      <div className="filters-container flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search clients..."
            className="pl-9"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button className="font-outfit">
          <Plus className="mr-2 h-4 w-4" />
          Add New Client
        </Button>
      </div>

      <div className="tabs-container">
        <Tabs defaultValue="all">
          <TabsList className="font-outfit">
            <TabsTrigger value="all">All Clients</TabsTrigger>
            <TabsTrigger value="leads">Leads</TabsTrigger>
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="closed">Closed</TabsTrigger>
          </TabsList>
          <TabsContent value="all" className="mt-6">
            <Card className="overflow-hidden border-none shadow-md">
              <CardHeader>
                <CardTitle className="font-outfit">Client List</CardTitle>
                <CardDescription>Manage all your clients and leads</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredClients.map((client) => (
                    <ClientCard key={client.id} client={client} />
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="leads" className="mt-6">
            <Card className="overflow-hidden border-none shadow-md">
              <CardHeader>
                <CardTitle className="font-outfit">Leads</CardTitle>
                <CardDescription>Potential clients who have shown interest</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredClients
                    .filter((c) => c.status === "lead")
                    .map((client) => (
                      <ClientCard key={client.id} client={client} />
                    ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="active" className="mt-6">
            <Card className="overflow-hidden border-none shadow-md">
              <CardHeader>
                <CardTitle className="font-outfit">Active Clients</CardTitle>
                <CardDescription>Clients actively looking for properties</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredClients
                    .filter((c) => c.status === "active")
                    .map((client) => (
                      <ClientCard key={client.id} client={client} />
                    ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="closed" className="mt-6">
            <Card className="overflow-hidden border-none shadow-md">
              <CardHeader>
                <CardTitle className="font-outfit">Closed Deals</CardTitle>
                <CardDescription>Clients who have completed transactions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredClients
                    .filter((c) => c.status === "closed")
                    .map((client) => (
                      <ClientCard key={client.id} client={client} />
                    ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

function ClientCard({ client }: { client: any }) {
  return (
    <div className="client-card flex flex-col justify-between rounded-lg border p-4 transition-colors hover:bg-muted/50 sm:flex-row sm:items-center">
      <div className="flex items-center gap-4">
        <Avatar>
          <AvatarImage src={client.avatar || "/placeholder.svg"} alt={client.name} />
          <AvatarFallback>{client.name.substring(0, 2).toUpperCase()}</AvatarFallback>
        </Avatar>
        <div>
          <div className="flex items-center gap-2">
            <h4 className="font-outfit font-semibold">{client.name}</h4>
            <Badge
              variant={client.status === "lead" ? "outline" : client.status === "active" ? "secondary" : "default"}
              className={
                client.status === "lead"
                  ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
                  : client.status === "active"
                    ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                    : "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
              }
            >
              {client.status.charAt(0).toUpperCase() + client.status.slice(1)}
            </Badge>
          </div>
          <div className="mt-1 text-sm text-muted-foreground">
            <span>Interest: {client.interest}</span>
          </div>
          <div className="mt-1 text-sm text-muted-foreground">
            <span>Budget: {client.budget}</span>
          </div>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2 sm:mt-0 sm:gap-4">
        <Button variant="outline" size="sm" className="h-8 gap-1">
          <Phone className="h-3 w-3" />
          <span className="sr-only sm:not-sr-only sm:inline">Call</span>
        </Button>
        <Button variant="outline" size="sm" className="h-8 gap-1">
          <Mail className="h-3 w-3" />
          <span className="sr-only sm:not-sr-only sm:inline">Email</span>
        </Button>
        <Button variant="outline" size="sm" className="h-8 gap-1">
          <Calendar className="h-3 w-3" />
          <span className="sr-only sm:not-sr-only sm:inline">Schedule</span>
        </Button>
        <Button variant="ghost" size="sm" className="h-8 gap-1 group">
          View
          <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>
    </div>
  )
}
