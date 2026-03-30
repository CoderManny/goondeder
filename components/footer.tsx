import { GraduationCap, Facebook, Twitter, Instagram, Youtube } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* School Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <GraduationCap className="h-8 w-8" />
              <div>
                <h3 className="font-bold text-lg">Learn More High School</h3>
                <p className="text-sm opacity-90">Excellence in Education</p>
              </div>
            </div>
            <p className="text-sm opacity-90 text-pretty">
              {
                "Empowering students since 1985 with quality education and innovative programs in the heart of Kingston, Jamaica."
              }
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#program" className="opacity-90 hover:opacity-100 transition-opacity">
                  Payment Program
                </a>
              </li>
              <li>
                <a href="#about" className="opacity-90 hover:opacity-100 transition-opacity">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="opacity-90 hover:opacity-100 transition-opacity">
                  Contact
                </a>
              </li>
              <li>
                <a href="/admissions" className="opacity-90 hover:opacity-100 transition-opacity">
                  Admissions
                </a>
              </li>
            </ul>
          </div>

          {/* Academic Programs */}
          <div className="space-y-4">
            <h4 className="font-semibold">Academic Programs</h4>
            <ul className="space-y-2 text-sm">
              <li className="opacity-90">CSEC Preparation</li>
              <li className="opacity-90">CAPE Programs</li>
              <li className="opacity-90">Sciences & Mathematics</li>
              <li className="opacity-90">Humanities & Arts</li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="space-y-4">
            <h4 className="font-semibold">Connect With Us</h4>
            <div className="space-y-2 text-sm">
              <p className="opacity-90">123 Education Drive</p>
              <p className="opacity-90">New Kingston, Jamaica</p>
              <p className="opacity-90">Phone: +1 (876) 555-0123</p>
            </div>
            <div className="flex space-x-2">
              <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
                <Youtube className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-sm opacity-90">
            © 2025 Learn More High School. All rights reserved. | Fee Payment Initiative Program 2025-26
          </p>
        </div>
      </div>
    </footer>
  )
}
