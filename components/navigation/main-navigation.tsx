"use client"

import * as React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Building2, Menu } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { useTheme } from "next-themes"
import { MoonIcon, SunIcon } from "@radix-ui/react-icons"
import { FaTwitter, FaLinkedinIn, FaYoutube } from "react-icons/fa"

export function MainNavigation() {
  const [isOpen, setIsOpen] = React.useState(false)
  const { theme, setTheme } = useTheme()

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <Building2 className="h-6 w-6" />
          <span className="font-outfit text-xl font-bold">EstateNigeria</span>
        </Link>

        <nav className="hidden md:flex md:items-center md:space-x-6">
          <Link href="/properties" className="text-sm font-medium transition-colors hover:text-primary">
            Properties
          </Link>
          <Link href="/about" className="text-sm font-medium transition-colors hover:text-primary">
            About
          </Link>
          <Link href="/blog" className="text-sm font-medium transition-colors hover:text-primary">
            Blog
          </Link>
          <Link href="/careers" className="text-sm font-medium transition-colors hover:text-primary">
            Careers
          </Link>
          <Link href="/contact" className="text-sm font-medium transition-colors hover:text-primary">
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Toggle Theme"
            className="mr-2"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            <SunIcon className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <MoonIcon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>

          <div className="hidden md:flex md:items-center md:space-x-2">
            <Link href="https://twitter.com/estateNigeria" target="_blank" rel="noopener noreferrer">
              <Button variant="ghost" size="icon" className="rounded-full">
                <FaTwitter className="h-4 w-4" />
                <span className="sr-only">Twitter</span>
              </Button>
            </Link>
            <Link href="https://linkedin.com/company/estateNigeria" target="_blank" rel="noopener noreferrer">
              <Button variant="ghost" size="icon" className="rounded-full">
                <FaLinkedinIn className="h-4 w-4" />
                <span className="sr-only">LinkedIn</span>
              </Button>
            </Link>
            <Link href="https://youtube.com/estateNigeria" target="_blank" rel="noopener noreferrer">
              <Button variant="ghost" size="icon" className="rounded-full">
                <FaYoutube className="h-4 w-4" />
                <span className="sr-only">YouTube</span>
              </Button>
            </Link>
          </div>

          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col gap-4 py-4">
                <Link href="/" className="flex items-center space-x-2" onClick={() => setIsOpen(false)}>
                  <Building2 className="h-6 w-6" />
                  <span className="font-outfit font-bold">EstateNigeria</span>
                </Link>
                <div className="flex flex-col space-y-3">
                  <Link href="/properties" onClick={() => setIsOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start font-outfit">
                      Properties
                    </Button>
                  </Link>
                  <Link href="/about" onClick={() => setIsOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start font-outfit">
                      About Us
                    </Button>
                  </Link>
                  <Link href="/blog" onClick={() => setIsOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start font-outfit">
                      Blog
                    </Button>
                  </Link>
                  <Link href="/careers" onClick={() => setIsOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start font-outfit">
                      Careers
                    </Button>
                  </Link>
                  <Link href="/contact" onClick={() => setIsOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start font-outfit">
                      Contact
                    </Button>
                  </Link>

                  <div className="flex space-x-2 pt-4">
                    <Link href="https://twitter.com/estateNigeria" target="_blank" rel="noopener noreferrer">
                      <Button variant="ghost" size="icon" className="rounded-full">
                        <FaTwitter className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Link href="https://linkedin.com/company/estateNigeria" target="_blank" rel="noopener noreferrer">
                      <Button variant="ghost" size="icon" className="rounded-full">
                        <FaLinkedinIn className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Link href="https://youtube.com/estateNigeria" target="_blank" rel="noopener noreferrer">
                      <Button variant="ghost" size="icon" className="rounded-full">
                        <FaYoutube className="h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
