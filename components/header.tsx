import { Button } from "@/components/ui/button"
import { GraduationCap, Menu } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center space-x-2">
          <GraduationCap className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-xl font-bold text-primary">Learn More High School</h1>
            <p className="text-xs text-muted-foreground">Excellence in Education</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center space-x-6">
          <a href="#program" className="text-sm font-medium hover:text-primary transition-colors">
            Payment Program
          </a>
          <a href="#about" className="text-sm font-medium hover:text-primary transition-colors">
            About Us
          </a>
          <a href="#contact" className="text-sm font-medium hover:text-primary transition-colors">
            Contact
          </a>
          <Button size="sm">Apply Now</Button>
        </nav>

        <Button variant="ghost" size="sm" className="md:hidden">
          <Menu className="h-5 w-5" />
        </Button>
      </div>
    </header>
  )
}
