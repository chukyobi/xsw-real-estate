import Link from "next/link"
import { Building2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { FaTwitter, FaLinkedinIn, FaYoutube, FaFacebookF, FaInstagram } from "react-icons/fa"

export function MainFooter() {
  return (
    <footer className="bg-muted/30">
      <div className="mx-auto max-w-[1400px] px-4 py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Building2 className="h-6 w-6" />
              <span className="font-outfit font-bold">EstateNigeria</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Nigeria's leading real estate company providing premium properties and investment opportunities across the
              country.
            </p>
            <div className="flex space-x-4">
              <Link href="#" aria-label="Facebook">
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                  <FaFacebookF className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="#" aria-label="Twitter">
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                  <FaTwitter className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="#" aria-label="Instagram">
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                  <FaInstagram className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="#" aria-label="LinkedIn">
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                  <FaLinkedinIn className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="#" aria-label="YouTube">
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                  <FaYoutube className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
          <div>
            <h3 className="mb-4 font-outfit text-sm font-semibold">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/properties" className="text-muted-foreground hover:text-foreground">
                  Properties
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-foreground">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-muted-foreground hover:text-foreground">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-muted-foreground hover:text-foreground">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-foreground">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 font-outfit text-sm font-semibold">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/terms" className="text-muted-foreground hover:text-foreground">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-muted-foreground hover:text-foreground">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="text-muted-foreground hover:text-foreground">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="text-muted-foreground hover:text-foreground">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 font-outfit text-sm font-semibold">Subscribe to our newsletter</h3>
            <p className="mb-4 text-sm text-muted-foreground">
              Stay updated with the latest properties and real estate news
            </p>
            <div className="space-y-2">
              <Input type="email" placeholder="Your email address" className="rounded-full" />
              <Button className="w-full rounded-full font-outfit">Subscribe</Button>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-border pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} EstateNigeria. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
