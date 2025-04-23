"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Wallet, ArrowDownToLine, ArrowUpFromLine, Clock, CheckCircle2, Download, Filter } from "lucide-react"
import gsap from "gsap"

// Mock data for transactions
const transactions = [
  {
    id: 1,
    type: "commission",
    amount: "₦1,250,000",
    property: "Luxury Apartment in Ikoyi",
    date: "Apr 15, 2023",
    status: "completed",
  },
  {
    id: 2,
    type: "withdrawal",
    amount: "₦750,000",
    destination: "First Bank - **** 1234",
    date: "Apr 10, 2023",
    status: "completed",
  },
  {
    id: 3,
    type: "commission",
    amount: "₦850,000",
    property: "Commercial Space in Victoria Island",
    date: "Mar 28, 2023",
    status: "completed",
  },
  {
    id: 4,
    type: "withdrawal",
    amount: "₦500,000",
    destination: "First Bank - **** 1234",
    date: "Mar 15, 2023",
    status: "completed",
  },
  {
    id: 5,
    type: "commission",
    amount: "₦350,000",
    property: "2-Bedroom Apartment in Lekki",
    date: "Mar 5, 2023",
    status: "pending",
  },
]

export function AgentWallet() {
  const [withdrawAmount, setWithdrawAmount] = useState("")
  const [bank, setBank] = useState("")
  const [filteredTransactions, setFilteredTransactions] = useState(transactions)
  const [filter, setFilter] = useState("all")

  const pageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate heading
      gsap.fromTo(".wallet-heading", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" })

      // Animate balance card
      gsap.fromTo(
        ".balance-card",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: 0.2,
          ease: "power2.out",
        },
      )

      // Animate action cards
      gsap.fromTo(
        ".action-card",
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
    // Filter transactions based on filter
    if (filter === "all") {
      setFilteredTransactions(transactions)
    } else {
      setFilteredTransactions(transactions.filter((t) => t.type === filter))
    }
  }, [filter])

  const handleWithdraw = () => {
    // Handle withdrawal logic
    console.log("Withdraw amount:", withdrawAmount)
    console.log("Bank:", bank)
    // Reset form
    setWithdrawAmount("")
    setBank("")
  }

  return (
    <div ref={pageRef} className="space-y-8">
      <div className="wallet-heading">
        <h2 className="font-outfit text-3xl font-bold tracking-tight">Wallet</h2>
        <p className="text-muted-foreground">Manage your earnings and withdrawals</p>
      </div>

      <Card className="balance-card overflow-hidden border-none shadow-md">
        <CardHeader className="pb-4">
          <CardTitle className="font-outfit">Wallet Balance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <Wallet className="h-12 w-12 text-primary" />
            <div>
              <div className="font-outfit text-4xl font-bold">₦1,245,000</div>
              <p className="text-sm text-muted-foreground">Available for withdrawal</p>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
                <CheckCircle2 className="mr-1 h-3 w-3" />
                Available: ₦895,000
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <Badge
                variant="outline"
                className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
              >
                <Clock className="mr-1 h-3 w-3" />
                Pending: ₦350,000
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="action-card overflow-hidden border-none shadow-md">
          <CardHeader>
            <CardTitle className="font-outfit">Withdraw Funds</CardTitle>
            <CardDescription>Transfer your earnings to your bank account</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="amount" className="text-sm font-medium">
                  Amount (₦)
                </label>
                <Input
                  id="amount"
                  type="number"
                  placeholder="Enter amount"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="bank" className="text-sm font-medium">
                  Bank Account
                </label>
                <Select value={bank} onValueChange={setBank}>
                  <SelectTrigger id="bank">
                    <SelectValue placeholder="Select bank account" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="first-bank">First Bank - **** 1234</SelectItem>
                    <SelectItem value="gtb">GTBank - **** 5678</SelectItem>
                    <SelectItem value="add-new">+ Add new account</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full font-outfit" onClick={handleWithdraw}>
              <ArrowDownToLine className="mr-2 h-4 w-4" />
              Withdraw Funds
            </Button>
          </CardFooter>
        </Card>

        <Card className="action-card overflow-hidden border-none shadow-md">
          <CardHeader>
            <CardTitle className="font-outfit">Commission Structure</CardTitle>
            <CardDescription>Your current commission rates</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between rounded-lg border p-3">
                <div>
                  <h4 className="font-outfit font-medium">Direct Sales</h4>
                  <p className="text-sm text-muted-foreground">Properties you sell directly</p>
                </div>
                <Badge className="text-lg">5%</Badge>
              </div>
              <div className="flex items-center justify-between rounded-lg border p-3">
                <div>
                  <h4 className="font-outfit font-medium">Level 1 Referrals</h4>
                  <p className="text-sm text-muted-foreground">Sales by your direct referrals</p>
                </div>
                <Badge className="text-lg">2%</Badge>
              </div>
              <div className="flex items-center justify-between rounded-lg border p-3">
                <div>
                  <h4 className="font-outfit font-medium">Level 2 Referrals</h4>
                  <p className="text-sm text-muted-foreground">Sales by your indirect referrals</p>
                </div>
                <Badge className="text-lg">1%</Badge>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full font-outfit">
              <Download className="mr-2 h-4 w-4" />
              Download Commission Details
            </Button>
          </CardFooter>
        </Card>
      </div>

      <div className="tabs-container">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="font-outfit text-xl font-semibold">Transaction History</h3>
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter transactions" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Transactions</SelectItem>
                <SelectItem value="commission">Commissions</SelectItem>
                <SelectItem value="withdrawal">Withdrawals</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Card className="overflow-hidden border-none shadow-md">
          <CardContent className="p-0">
            <div className="rounded-md border">
              <div className="grid grid-cols-5 border-b bg-muted/50 p-4 font-outfit font-medium">
                <div>Type</div>
                <div>Amount</div>
                <div className="col-span-2">Details</div>
                <div>Date</div>
              </div>
              <div className="divide-y">
                {filteredTransactions.map((transaction) => (
                  <div key={transaction.id} className="grid grid-cols-5 items-center p-4">
                    <div>
                      {transaction.type === "commission" ? (
                        <Badge
                          variant="outline"
                          className="flex w-fit items-center gap-1 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                        >
                          <ArrowUpFromLine className="h-3 w-3" />
                          Commission
                        </Badge>
                      ) : (
                        <Badge
                          variant="outline"
                          className="flex w-fit items-center gap-1 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
                        >
                          <ArrowDownToLine className="h-3 w-3" />
                          Withdrawal
                        </Badge>
                      )}
                    </div>
                    <div className="font-outfit font-medium">{transaction.amount}</div>
                    <div className="col-span-2 text-sm">
                      {transaction.type === "commission" ? transaction.property : transaction.destination}
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <span>{transaction.date}</span>
                      {transaction.status === "completed" ? (
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                      ) : (
                        <Clock className="h-4 w-4 text-yellow-500" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-between pt-6">
            <Button variant="outline" className="font-outfit">
              <Download className="mr-2 h-4 w-4" />
              Export Transactions
            </Button>
            <Button variant="ghost" className="font-outfit">
              View All Transactions
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
