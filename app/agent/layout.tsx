import type React from "react"
import type { Metadata } from "next"
import { Inter, Outfit } from "next/font/google"
import "../globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { AgentPortalShell } from "@/components/agent/agent-portal-shell"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" })

export const metadata: Metadata = {
  title: "Agent Portal - EstateNigeria",
  description: "Agent portal for EstateNigeria's real estate professionals",
}

export default function AgentLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${outfit.variable} font-sans`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <AgentPortalShell>{children}</AgentPortalShell>
        </ThemeProvider>
      </body>
    </html>
  )
}
