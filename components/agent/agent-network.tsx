"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Search, Copy, Share2, ArrowRight, Users, TrendingUp, Award } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import gsap from "gsap"

// Mock data for network members
const networkMembers = [
  {
    id: 1,
    name: "Chioma Okonkwo",
    email: "chioma@example.com",
    phone: "+234 800 123 4567",
    level: "Level 1 (Direct)",
    status: "active",
    joinDate: "Jan 15, 2023",
    sales: 3,
    commission: "₦1,250,000",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 2,
    name: "Ibrahim Bello",
    email: "ibrahim@example.com",
    phone: "+234 800 987 6543",
    level: "Level 1 (Direct)",
    status: "active",
    joinDate: "Feb 3, 2023",
    sales: 2,
    commission: "₦850,000",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 3,
    name: "Amara Nwosu",
    email: "amara@example.com",
    phone: "+234 800 456 7890",
    level: "Level 2",
    status: "active",
    joinDate: "Mar 12, 2023",
    sales: 1,
    commission: "₦350,000",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 4,
    name: "Oluwaseun Adeyemi",
    email: "oluwaseun@example.com",
    phone: "+234 800 789 0123",
    level: "Level 2",
    status: "inactive",
    joinDate: "Apr 5, 2023",
    sales: 0,
    commission: "₦0",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 5,
    name: "Ngozi Okafor",
    email: "ngozi@example.com",
    phone: "+234 800 234 5678",
    level: "Level 1 (Direct)",
    status: "active",
    joinDate: "May 20, 2023",
    sales: 4,
    commission: "₦1,750,000",
    avatar: "/placeholder.svg?height=40&width=40",
  },
]

export function AgentNetwork() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredMembers, setFilteredMembers] = useState(networkMembers)
  const [activeTab, setActiveTab] = useState("all")
  const { toast } = useToast()

  const pageRef = useRef<HTMLDivElement>(null)
  const networkTreeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate heading
      gsap.fromTo(".network-heading", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" })

      // Animate referral card
      gsap.fromTo(
        ".referral-card",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: 0.2,
          ease: "power2.out",
        },
      )

      // Animate stats cards
      gsap.fromTo(
        ".stat-card",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          delay: 0.3,
          ease: "power2.out",
        },
      )

      // Animate tabs
      gsap.fromTo(
        ".tabs-container",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: 0.5,
          ease: "power2.out",
        },
      )
    }, pageRef)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    // Animate network tree when tab changes to "hierarchy"
    if (activeTab === "hierarchy" && networkTreeRef.current) {
      const ctx = gsap.context(() => {
        // Animate the main node
        gsap.fromTo(
          ".network-node-main",
          { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.7)" },
        )

        // Animate the connecting lines
        gsap.fromTo(
          ".network-line",
          { opacity: 0, scaleY: 0 },
          { opacity: 1, scaleY: 1, duration: 0.6, delay: 0.3, ease: "power2.out" },
        )

        // Animate the upliner nodes
        gsap.fromTo(
          ".network-node-up",
          { opacity: 0, y: -20 },
          { opacity: 1, y: 0, duration: 0.6, delay: 0.5, stagger: 0.1, ease: "back.out(1.7)" },
        )

        // Animate the downliner nodes
        gsap.fromTo(
          ".network-node-down",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, delay: 0.7, stagger: 0.1, ease: "back.out(1.7)" },
        )
      }, networkTreeRef)

      return () => ctx.revert()
    }
  }, [activeTab])

  useEffect(() => {
    // Filter members based on search term
    const filtered = networkMembers.filter((member) => {
      return (
        member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.level.toLowerCase().includes(searchTerm.toLowerCase())
      )
    })

    setFilteredMembers(filtered)
  }, [searchTerm])

  const copyReferralLink = () => {
    navigator.clipboard.writeText("https://estateNigeria.com/register?ref=AG12345")
    toast({
      title: "Referral link copied!",
      description: "The link has been copied to your clipboard.",
    })
  }

  return (
    <div ref={pageRef} className="space-y-8 w-full">
      <div className="network-heading">
        <h2 className="font-outfit text-3xl font-bold tracking-tight">My Network</h2>
        <p className="text-muted-foreground">Manage your team and track their performance</p>
      </div>

      <Card className="referral-card overflow-hidden border-none shadow-md">
        <CardHeader>
          <CardTitle className="font-outfit">Your Referral Link</CardTitle>
          <CardDescription>Share this link to invite new agents to join your network</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2">
            <Input value="https://estateNigeria.com/register?ref=AG12345" readOnly className="bg-muted/50" />
            <Button variant="outline" size="icon" onClick={copyReferralLink}>
              <Copy className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon">
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <Badge variant="outline" className="text-xs">
              Agent Code: AG12345
            </Badge>
            <Badge variant="outline" className="text-xs">
              Silver Agent
            </Badge>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="stat-card overflow-hidden border-none shadow-md">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="font-outfit text-sm font-medium">Team Size</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="font-outfit text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">4 direct referrals</p>
          </CardContent>
        </Card>
        <Card className="stat-card overflow-hidden border-none shadow-md">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="font-outfit text-sm font-medium">Team Performance</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="font-outfit text-2xl font-bold">₦4,200,000</div>
            <p className="text-xs text-muted-foreground">Total team commission</p>
          </CardContent>
        </Card>
        <Card className="stat-card overflow-hidden border-none shadow-md">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="font-outfit text-sm font-medium">Your Rank</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="font-outfit text-2xl font-bold">Silver Agent</div>
            <p className="text-xs text-muted-foreground">75% to Gold Agent</p>
          </CardContent>
        </Card>
      </div>

      <div className="tabs-container">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search team members..."
              className="pl-9"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button className="font-outfit">Invite New Agent</Button>
        </div>

        <Tabs defaultValue="all" onValueChange={setActiveTab}>
          <TabsList className="font-outfit">
            <TabsTrigger value="all">All Members</TabsTrigger>
            <TabsTrigger value="direct">Direct Referrals</TabsTrigger>
            <TabsTrigger value="level2">Level 2</TabsTrigger>
            <TabsTrigger value="hierarchy">Network Hierarchy</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-6">
            <Card className="overflow-hidden border-none shadow-md">
              <CardHeader>
                <CardTitle className="font-outfit">Network Members</CardTitle>
                <CardDescription>All agents in your downline network</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredMembers.map((member) => (
                    <div
                      key={member.id}
                      className="flex items-center justify-between rounded-lg border p-4 transition-colors hover:bg-muted/50"
                    >
                      <div className="flex items-center gap-4">
                        <Avatar>
                          <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.name} />
                          <AvatarFallback>{member.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-outfit font-semibold">{member.name}</h4>
                          <div className="mt-1 text-sm text-muted-foreground">
                            <span>{member.level}</span>
                            <span className="mx-2">•</span>
                            <span>Joined: {member.joinDate}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="font-outfit font-medium">{member.commission}</div>
                          <div className="text-sm text-muted-foreground">{member.sales} sales</div>
                        </div>
                        <Button variant="ghost" size="sm" className="gap-1 group">
                          View
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="direct" className="mt-6">
            <Card className="overflow-hidden border-none shadow-md">
              <CardHeader>
                <CardTitle className="font-outfit">Direct Referrals</CardTitle>
                <CardDescription>Agents you personally referred</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredMembers
                    .filter((m) => m.level.includes("Direct"))
                    .map((member) => (
                      <div
                        key={member.id}
                        className="flex items-center justify-between rounded-lg border p-4 transition-colors hover:bg-muted/50"
                      >
                        <div className="flex items-center gap-4">
                          <Avatar>
                            <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.name} />
                            <AvatarFallback>{member.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                          </Avatar>
                          <div>
                            <h4 className="font-outfit font-semibold">{member.name}</h4>
                            <div className="mt-1 text-sm text-muted-foreground">
                              <span>{member.level}</span>
                              <span className="mx-2">•</span>
                              <span>Joined: {member.joinDate}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <div className="font-outfit font-medium">{member.commission}</div>
                            <div className="text-sm text-muted-foreground">{member.sales} sales</div>
                          </div>
                          <Button variant="ghost" size="sm" className="gap-1 group">
                            View
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                          </Button>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="level2" className="mt-6">
            <Card className="overflow-hidden border-none shadow-md">
              <CardHeader>
                <CardTitle className="font-outfit">Level 2 Members</CardTitle>
                <CardDescription>Agents referred by your direct referrals</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredMembers
                    .filter((m) => m.level.includes("Level 2"))
                    .map((member) => (
                      <div
                        key={member.id}
                        className="flex items-center justify-between rounded-lg border p-4 transition-colors hover:bg-muted/50"
                      >
                        <div className="flex items-center gap-4">
                          <Avatar>
                            <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.name} />
                            <AvatarFallback>{member.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                          </Avatar>
                          <div>
                            <h4 className="font-outfit font-semibold">{member.name}</h4>
                            <div className="mt-1 text-sm text-muted-foreground">
                              <span>{member.level}</span>
                              <span className="mx-2">•</span>
                              <span>Joined: {member.joinDate}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <div className="font-outfit font-medium">{member.commission}</div>
                            <div className="text-sm text-muted-foreground">{member.sales} sales</div>
                          </div>
                          <Button variant="ghost" size="sm" className="gap-1 group">
                            View
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                          </Button>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="hierarchy" className="mt-6">
            <Card className="overflow-hidden border-none shadow-md">
              <CardHeader>
                <CardTitle className="font-outfit">Network Hierarchy</CardTitle>
                <CardDescription>Visual representation of your network structure</CardDescription>
              </CardHeader>
              <CardContent>
                <div ref={networkTreeRef} className="network-tree p-8">
                  {/* Upliners */}
                  <div className="flex justify-center mb-8">
                    <div className="network-node-up flex flex-col items-center">
                      <Avatar className="h-16 w-16 border-4 border-blue-100 dark:border-blue-900">
                        <AvatarImage src="/placeholder.svg?height=64&width=64" alt="Sarah Johnson" />
                        <AvatarFallback className="text-lg">SJ</AvatarFallback>
                      </Avatar>
                      <div className="mt-2 text-center">
                        <p className="font-medium">Sarah Johnson</p>
                        <p className="text-xs text-muted-foreground">Gold Agent (Upliner)</p>
                      </div>
                    </div>
                  </div>

                  {/* Connecting line */}
                  <div className="network-line flex justify-center">
                    <div className="h-12 w-0.5 bg-gray-300 dark:bg-gray-600"></div>
                  </div>

                  {/* Main node (You) */}
                  <div className="flex justify-center mb-8">
                    <div className="network-node-main flex flex-col items-center">
                      <Avatar className="h-20 w-20 border-4 border-primary/20">
                        <AvatarImage src="/placeholder.svg?height=80&width=80" alt="John Doe" />
                        <AvatarFallback className="text-xl">JD</AvatarFallback>
                      </Avatar>
                      <div className="mt-2 text-center">
                        <p className="font-semibold">John Doe (You)</p>
                        <p className="text-sm text-muted-foreground">Silver Agent</p>
                      </div>
                    </div>
                  </div>

                  {/* Connecting lines to downliners */}
                  <div className="network-line flex justify-center mb-8">
                    <div className="flex w-full max-w-3xl items-end justify-between">
                      <div className="flex flex-col items-center">
                        <div className="h-12 w-0.5 bg-gray-300 dark:bg-gray-600"></div>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="h-12 w-0.5 bg-gray-300 dark:bg-gray-600"></div>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="h-12 w-0.5 bg-gray-300 dark:bg-gray-600"></div>
                      </div>
                    </div>
                  </div>

                  {/* Downliners */}
                  <div className="flex justify-center">
                    <div className="grid grid-cols-3 gap-8 w-full max-w-3xl">
                      {/* Downliner 1 */}
                      <div className="network-node-down flex flex-col items-center">
                        <Avatar className="h-16 w-16 border-4 border-green-100 dark:border-green-900">
                          <AvatarImage src="/placeholder.svg?height=64&width=64" alt="Chioma Okonkwo" />
                          <AvatarFallback className="text-lg">CO</AvatarFallback>
                        </Avatar>
                        <div className="mt-2 text-center">
                          <p className="font-medium">Chioma Okonkwo</p>
                          <p className="text-xs text-muted-foreground">Bronze Agent</p>
                          <p className="text-xs text-muted-foreground">3 Downliners</p>
                        </div>
                      </div>

                      {/* Downliner 2 */}
                      <div className="network-node-down flex flex-col items-center">
                        <Avatar className="h-16 w-16 border-4 border-green-100 dark:border-green-900">
                          <AvatarImage src="/placeholder.svg?height=64&width=64" alt="Ibrahim Bello" />
                          <AvatarFallback className="text-lg">IB</AvatarFallback>
                        </Avatar>
                        <div className="mt-2 text-center">
                          <p className="font-medium">Ibrahim Bello</p>
                          <p className="text-xs text-muted-foreground">Bronze Agent</p>
                          <p className="text-xs text-muted-foreground">1 Downliner</p>
                        </div>
                      </div>

                      {/* Downliner 3 */}
                      <div className="network-node-down flex flex-col items-center">
                        <Avatar className="h-16 w-16 border-4 border-green-100 dark:border-green-900">
                          <AvatarImage src="/placeholder.svg?height=64&width=64" alt="Ngozi Okafor" />
                          <AvatarFallback className="text-lg">NO</AvatarFallback>
                        </Avatar>
                        <div className="mt-2 text-center">
                          <p className="font-medium">Ngozi Okafor</p>
                          <p className="text-xs text-muted-foreground">Bronze Agent</p>
                          <p className="text-xs text-muted-foreground">2 Downliners</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
