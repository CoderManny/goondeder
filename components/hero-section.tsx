import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight, Star, GraduationCap } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative py-20 px-4 bg-gradient-to-br from-primary/5 to-accent/5">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-primary">
                <Star className="h-5 w-5 fill-current" />
                <span className="text-sm font-medium">Academic Year 2025-26</span>
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-balance leading-tight">
                Fee Payment Initiative Program
              </h1>
              <p className="text-xl text-muted-foreground text-pretty">
                {
                  "Making quality education accessible with flexible payment options designed for Jamaican families. Choose from our innovative payment plans with built-in savings benefits."
                }
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="group">
                Learn More About Plans
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg">
                Download Brochure
              </Button>
            </div>
          </div>

          <div className="relative">
            <img
              src="/jamaican-high-school-students-in-uniform-studying-.jpg"
              alt="Learn More High School students"
              className="rounded-lg shadow-2xl"
            />
            <Card className="absolute -bottom-6 -left-6 p-4 bg-card/95 backdrop-blur">
              <div className="flex items-center space-x-3">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <GraduationCap className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">1,200+ Students</p>
                  <p className="text-sm text-muted-foreground">Enrolled for 2025-26</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
