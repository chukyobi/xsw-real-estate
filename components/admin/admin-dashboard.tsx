"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowRight, ArrowUpRight, Building, CreditCard, DollarSign, Users } from "lucide-react"
import { useEffect, useRef } from "react"
import gsap from "gsap"
import { Chart } from "@/components/ui/chart"
import { Area, AreaChart, CartesianGrid, Legend, PieChart, Pie, Tooltip, XAxis, YAxis, Cell } from "recharts"

// Mock data for charts
const revenueData = [
  { month: "Jan", revenue: 25000000 },
  { month: "Feb", revenue: 30000000 },
  { month: "Mar", revenue: 28000000 },
  { month: "Apr", revenue: 35000000 },
  { month: "May", revenue: 32000000 },
  { month: "Jun", revenue: 40000000 },
  { month: "Jul", revenue: 45000000 },
  { month: "Aug", revenue: 48000000 },
  { month: "Sep", revenue: 50000000 },
  { month: "Oct", revenue: 52000000 },
  { month: "Nov", revenue: 55000000 },
  { month: "Dec", revenue: 60000000 },
]

const agentPerformanceData = [
  { name: "Oluwaseun", value: 35 },
  { name: "Chioma", value: 25 },
  { name: "Ibrahim", value: 20 },
  { name: "Ngozi", value: 15 },
  { name: "Amara", value: 5 },
]

const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff8042", "#0088FE"]

export function AdminDashboard() {
  const dashboardRef = useRef<HTMLDivElement>(null)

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
    <div ref={dashboardRef} className="space-y-8">
      <div className="dashboard-heading">
        <h2 className="font-outfit text-3xl font-bold tracking-tight">Admin Dashboard</h2>
        <p className="text-muted-foreground">Welcome back, Admin! Here's an overview of EstateNigeria's performance.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="stat-card overflow-hidden border-none bg-gradient-to-br from-violet-500/20 to-violet-500/5 shadow-md transition-all hover:shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="font-outfit text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-violet-500" />
          </CardHeader>
          <CardContent>
            <div className="font-outfit text-2xl font-bold">₦245,000,000</div>
            <p className="text-xs text-muted-foreground">+18.2% from last month</p>
          </CardContent>
        </Card>
        <Card className="stat-card overflow-hidden border-none bg-gradient-to-br from-blue-500/20 to-blue-500/5 shadow-md transition-all hover:shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="font-outfit text-sm font-medium">Active Agents</CardTitle>
            <Users className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="font-outfit text-2xl font-bold">1,248</div>
            <p className="text-xs text-muted-foreground">+124 this month</p>
          </CardContent>
        </Card>
        <Card className="stat-card overflow-hidden border-none bg-gradient-to-br from-green-500/20 to-green-500/5 shadow-md transition-all hover:shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="font-outfit text-sm font-medium">Properties Listed</CardTitle>
            <Building className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="font-outfit text-2xl font-bold">342</div>
            <p className="text-xs text-muted-foreground">+28 this month</p>
          </CardContent>
        </Card>
        <Card className="stat-card overflow-hidden border-none bg-gradient-to-br from-amber-500/20 to-amber-500/5 shadow-md transition-all hover:shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="font-outfit text-sm font-medium">Commissions Paid</CardTitle>
            <CreditCard className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="font-outfit text-2xl font-bold">₦42,500,000</div>
            <p className="text-xs text-muted-foreground">+12.5% from last month</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="chart-card lg:col-span-4 overflow-hidden border-none shadow-md">
          <CardHeader>
            <CardTitle className="font-outfit">Revenue Overview</CardTitle>
            <CardDescription>Company revenue over the last 12 months</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <div className="h-[300px] w-full">
              <Chart>
                <AreaChart data={revenueData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" />
                  <YAxis
                    tickFormatter={(value) =>
                      new Intl.NumberFormat("en-NG", {
                        style: "currency",
                        currency: "NGN",
                        notation: "compact",
                        maximumFractionDigits: 1,
                      }).format(value)
                    }
                  />
                  <CartesianGrid strokeDasharray="3 3" />
                  <Tooltip
                    formatter={(value) =>
                      new Intl.NumberFormat("en-NG", {
                        style: "currency",
                        currency: "NGN",
                      }).format(Number(value))
                    }
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#8884d8" fillOpacity={1} fill="url(#colorRevenue)" />
                </AreaChart>
              </Chart>
            </div>
          </CardContent>
        </Card>
        <Card className="chart-card lg:col-span-3 overflow-hidden border-none shadow-md">
          <CardHeader>
            <CardTitle className="font-outfit">Agent Performance</CardTitle>
            <CardDescription>Top performing agents by sales volume</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <Chart>
                <PieChart>
                  <Pie
                    data={agentPerformanceData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {agentPerformanceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </Chart>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="tabs-container">
        <Tabs defaultValue="pending">
          <TabsList>
            <TabsTrigger value="pending">Pending Approvals</TabsTrigger>
            <TabsTrigger value="recent">Recent Transactions</TabsTrigger>
            <TabsTrigger value="content">Content Updates</TabsTrigger>
          </TabsList>
          <TabsContent value="pending" className="mt-6">
            <Card className="overflow-hidden border-none shadow-md">
              <CardHeader>
                <CardTitle className="font-outfit">Pending Approvals</CardTitle>
                <CardDescription>Items requiring your approval</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between rounded-lg border p-4 transition-colors hover:bg-muted/50"
                    >
                      <div>
                        <h4 className="font-semibold">Agent Verification Request</h4>
                        <div className="mt-1 text-sm text-muted-foreground">
                          <span>Submitted by: John Doe</span>
                          <span className="mx-2">•</span>
                          <span>2 days ago</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="rounded-full">
                          Reject
                        </Button>
                        <Button size="sm" className="rounded-full">
                          Approve
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full rounded-full" asChild>
                  <Link href="/admin/approvals">
                    View All Pending Approvals
                    <ArrowUpRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
          <TabsContent value="recent" className="mt-6">
            <Card className="overflow-hidden border-none shadow-md">
              <CardHeader>
                <CardTitle className="font-outfit">Recent Transactions</CardTitle>
                <CardDescription>Latest financial activities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between rounded-lg border p-4 transition-colors hover:bg-muted/50"
                    >
                      <div>
                        <h4 className="font-semibold">Commission Payout</h4>
                        <div className="mt-1 text-sm text-muted-foreground">
                          <span>Agent: Chioma Okonkwo</span>
                          <span className="mx-2">•</span>
                          <span>₦1,250,000</span>
                          <span className="mx-2">•</span>
                          <span>April 15, 2023</span>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="gap-1 rounded-full">
                        View Details
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full rounded-full" asChild>
                  <Link href="/admin/finance/transactions">
                    View All Transactions
                    <ArrowUpRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
          <TabsContent value="content" className="mt-6">
            <Card className="overflow-hidden border-none shadow-md">
              <CardHeader>
                <CardTitle className="font-outfit">Content Updates</CardTitle>
                <CardDescription>Recent website content changes</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between rounded-lg border p-4 transition-colors hover:bg-muted/50"
                    >
                      <div>
                        <h4 className="font-semibold">New Blog Post Published</h4>
                        <div className="mt-1 text-sm text-muted-foreground">
                          <span>Title: "Top 10 Property Investment Tips for 2023"</span>
                          <span className="mx-2">•</span>
                          <span>April 18, 2023</span>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="gap-1 rounded-full">
                        View
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full rounded-full" asChild>
                  <Link href="/admin/content">
                    Manage Content
                    <ArrowUpRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
