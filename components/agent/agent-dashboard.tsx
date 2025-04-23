"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowRight, ArrowUpRight, Building, CreditCard, DollarSign, Network, Users } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  RadialLinearScale,
} from "chart.js"
import { Line, Doughnut } from "react-chartjs-2"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  RadialLinearScale,
)

export function AgentDashboard() {
  const dashboardRef = useRef<HTMLDivElement>(null)
  const [showNetworkModal, setShowNetworkModal] = useState(false)

  // Chart data
  const commissionData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Commission Earnings",
        data: [150000, 220000, 180000, 250000, 300000, 280000],
        borderColor: "rgb(99, 102, 241)",
        backgroundColor: "rgba(99, 102, 241, 0.1)",
        tension: 0.4,
        fill: true,
      },
    ],
  }

  const teamPerformanceData = {
    labels: ["Direct Sales", "Team Sales", "Pending"],
    datasets: [
      {
        label: "Sales Distribution",
        data: [4, 8, 3],
        backgroundColor: ["rgba(99, 102, 241, 0.8)", "rgba(59, 130, 246, 0.8)", "rgba(168, 85, 247, 0.8)"],
        borderColor: ["rgba(99, 102, 241, 1)", "rgba(59, 130, 246, 1)", "rgba(168, 85, 247, 1)"],
        borderWidth: 1,
      },
    ],
  }

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate heading
      gsap.fromTo(".dashboard-heading", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" })

      // Animate stat cards
      gsap.fromTo(
        ".stat-card",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          delay: 0.2,
          ease: "power2.out",
        },
      )

      // Animate charts
      gsap.fromTo(
        ".chart-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          delay: 0.4,
          ease: "power2.out",
        },
      )

      // Animate tabs content
      gsap.fromTo(
        ".tabs-container",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.6,
          ease: "power2.out",
        },
      )
    }, dashboardRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={dashboardRef} className="space-y-8 w-full">
      <div className="dashboard-heading">
        <h2 className="font-outfit text-3xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-muted-foreground">Welcome back, John! Here's an overview of your agent performance.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="stat-card overflow-hidden border-none shadow-md transition-all hover:shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="font-outfit text-sm font-medium">Total Earnings</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="font-outfit text-2xl font-bold">₦1,245,000</div>
            <p className="text-xs text-muted-foreground">+20.1% from last month</p>
          </CardContent>
        </Card>
        <Card className="stat-card overflow-hidden border-none shadow-md transition-all hover:shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="font-outfit text-sm font-medium">Pending Commission</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="font-outfit text-2xl font-bold">₦350,000</div>
            <p className="text-xs text-muted-foreground">3 properties pending</p>
          </CardContent>
        </Card>
        <Card className="stat-card overflow-hidden border-none shadow-md transition-all hover:shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="font-outfit text-sm font-medium">Team Members</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="font-outfit text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">+2 this month</p>
          </CardContent>
        </Card>
        <Card className="stat-card overflow-hidden border-none shadow-md transition-all hover:shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="font-outfit text-sm font-medium">Properties Sold</CardTitle>
            <Building className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="font-outfit text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">+3 from last month</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="chart-card lg:col-span-4 overflow-hidden border-none shadow-md">
          <CardHeader>
            <CardTitle className="font-outfit">Commission Overview</CardTitle>
            <CardDescription>Your commission earnings over the last 6 months</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <div className="h-[300px] w-full">
              <Line
                data={commissionData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      position: "top",
                    },
                  },
                  scales: {
                    y: {
                      beginAtZero: true,
                      ticks: {
                        callback: (value) => "₦" + value.toLocaleString(),
                      },
                    },
                  },
                }}
              />
            </div>
          </CardContent>
        </Card>
        <Card className="chart-card lg:col-span-3 overflow-hidden border-none shadow-md">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="font-outfit">Network Performance</CardTitle>
              <CardDescription>Your team's performance metrics</CardDescription>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setShowNetworkModal(true)}>
              <Network className="mr-1 h-4 w-4" />
              <span>View Hierarchy</span>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full flex items-center justify-center">
              <div className="w-3/4 h-3/4">
                <Doughnut
                  data={teamPerformanceData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        position: "bottom",
                      },
                    },
                  }}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="tabs-container">
        <Tabs defaultValue="properties">
          <TabsList className="font-outfit">
            <TabsTrigger value="properties">Available Properties</TabsTrigger>
            <TabsTrigger value="leads">Recent Leads</TabsTrigger>
            <TabsTrigger value="announcements">Announcements</TabsTrigger>
          </TabsList>
          <TabsContent value="properties" className="mt-6">
            <Card className="overflow-hidden border-none shadow-md">
              <CardHeader>
                <CardTitle className="font-outfit">Available Properties for Promotion</CardTitle>
                <CardDescription>Properties you can promote to earn commission</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between rounded-lg border p-4 transition-colors hover:bg-muted/50"
                    >
                      <div>
                        <h4 className="font-outfit font-semibold">Luxury Apartment in Ikoyi</h4>
                        <div className="mt-1 text-sm text-muted-foreground">
                          <span>₦120,000,000</span>
                          <span className="mx-2">•</span>
                          <span>5% Commission</span>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="gap-1 group">
                        View Details
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full font-outfit" asChild>
                  <Link href="/agent/properties">
                    View All Properties
                    <ArrowUpRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
          <TabsContent value="leads" className="mt-6">
            <Card className="overflow-hidden border-none shadow-md">
              <CardHeader>
                <CardTitle className="font-outfit">Recent Client Leads</CardTitle>
                <CardDescription>Potential clients who have shown interest</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between rounded-lg border p-4 transition-colors hover:bg-muted/50"
                    >
                      <div>
                        <h4 className="font-outfit font-semibold">Chioma Okonkwo</h4>
                        <div className="mt-1 text-sm text-muted-foreground">
                          <span>Interested in: 3-bedroom apartment in Lekki</span>
                          <span className="mx-2">•</span>
                          <span>2 days ago</span>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="gap-1 group">
                        Contact
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full font-outfit" asChild>
                  <Link href="/agent/clients">
                    View All Leads
                    <ArrowUpRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
          <TabsContent value="announcements" className="mt-6">
            <Card className="overflow-hidden border-none shadow-md">
              <CardHeader>
                <CardTitle className="font-outfit">Recent Announcements</CardTitle>
                <CardDescription>Important updates from EstateNigeria</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="rounded-lg border p-4 transition-colors hover:bg-muted/50">
                      <h4 className="font-outfit font-semibold">New Commission Structure</h4>
                      <p className="mt-1 text-sm text-muted-foreground">
                        We're excited to announce our new commission structure that rewards top-performing agents with
                        higher rates.
                      </p>
                      <p className="mt-2 text-xs text-muted-foreground">Posted: April 15, 2023</p>
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full font-outfit" asChild>
                  <Link href="/agent/announcements">
                    View All Announcements
                    <ArrowUpRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Network Hierarchy Modal */}
      <Dialog open={showNetworkModal} onOpenChange={setShowNetworkModal}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Your Network Hierarchy</DialogTitle>
            <DialogDescription>
              Visual representation of your upliners and downliners in the EstateNigeria network
            </DialogDescription>
          </DialogHeader>
          <div className="p-4">
            <div className="network-tree flex flex-col items-center">
              {/* Upliner */}
              <div className="mb-8">
                <div className="flex flex-col items-center">
                  <div className="mb-2 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900">
                    <Users className="h-8 w-8 text-blue-600 dark:text-blue-300" />
                  </div>
                  <div className="text-center">
                    <p className="font-medium">Sarah Johnson</p>
                    <p className="text-sm text-muted-foreground">Gold Agent (Upliner)</p>
                  </div>
                </div>
              </div>

              {/* Connecting line */}
              <div className="h-8 w-0.5 bg-gray-300 dark:bg-gray-600"></div>

              {/* Current user */}
              <div className="mb-8">
                <div className="flex flex-col items-center">
                  <div className="mb-2 flex h-20 w-20 items-center justify-center rounded-full bg-primary/20">
                    <Users className="h-10 w-10 text-primary" />
                  </div>
                  <div className="text-center">
                    <p className="font-medium">John Doe (You)</p>
                    <p className="text-sm text-muted-foreground">Silver Agent</p>
                  </div>
                </div>
              </div>

              {/* Connecting lines to downliners */}
              <div className="mb-4 flex w-full justify-center">
                <div className="flex w-3/4 items-center">
                  <div className="h-0.5 flex-1 bg-gray-300 dark:bg-gray-600"></div>
                  <div className="h-8 w-0.5 bg-gray-300 dark:bg-gray-600"></div>
                  <div className="h-0.5 flex-1 bg-gray-300 dark:bg-gray-600"></div>
                </div>
              </div>

              {/* Downliners */}
              <div className="grid grid-cols-3 gap-8">
                {/* Downliner 1 */}
                <div className="flex flex-col items-center">
                  <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-green-100 dark:bg-green-900">
                    <Users className="h-7 w-7 text-green-600 dark:text-green-300" />
                  </div>
                  <div className="text-center">
                    <p className="font-medium">Chioma Okonkwo</p>
                    <p className="text-sm text-muted-foreground">Bronze Agent</p>
                  </div>
                </div>

                {/* Downliner 2 */}
                <div className="flex flex-col items-center">
                  <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-green-100 dark:bg-green-900">
                    <Users className="h-7 w-7 text-green-600 dark:text-green-300" />
                  </div>
                  <div className="text-center">
                    <p className="font-medium">Ibrahim Bello</p>
                    <p className="text-sm text-muted-foreground">Bronze Agent</p>
                  </div>
                </div>

                {/* Downliner 3 */}
                <div className="flex flex-col items-center">
                  <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-green-100 dark:bg-green-900">
                    <Users className="h-7 w-7 text-green-600 dark:text-green-300" />
                  </div>
                  <div className="text-center">
                    <p className="font-medium">Ngozi Okafor</p>
                    <p className="text-sm text-muted-foreground">Bronze Agent</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
