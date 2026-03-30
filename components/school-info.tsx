import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Users, Award, BookOpen, Globe, Trophy } from "lucide-react"

export function SchoolInfo() {
  const achievements = [
    { icon: Trophy, label: "CSEC Excellence", value: "95% Pass Rate" },
    { icon: Users, label: "Student Body", value: "1,200+ Students" },
    { icon: Award, label: "Years of Service", value: "Since 1985" },
    { icon: BookOpen, label: "Academic Programs", value: "15+ Subjects" },
  ]

  return (
    <section id="about" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="secondary">About Our School</Badge>
              <h2 className="text-3xl lg:text-4xl font-bold text-balance">Learn More High School</h2>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>Kingston, Jamaica</span>
              </div>
            </div>

            <div className="space-y-6">
              <p className="text-lg text-muted-foreground text-pretty">
                {
                  "Established in 1985, Learn More High School has been a cornerstone of educational excellence in Kingston, Jamaica. We are committed to nurturing young minds and preparing students for success in an increasingly connected world."
                }
              </p>

              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Our Mission</h3>
                <p className="text-muted-foreground text-pretty">
                  {
                    "To provide quality education that empowers students to become critical thinkers, responsible citizens, and lifelong learners who contribute positively to their communities and the global society."
                  }
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Academic Excellence</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-center space-x-2">
                    <Globe className="h-4 w-4 text-primary" />
                    <span>{"CSEC and CAPE examination preparation"}</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <BookOpen className="h-4 w-4 text-primary" />
                    <span>{"Comprehensive curriculum covering sciences, humanities, and arts"}</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Users className="h-4 w-4 text-primary" />
                    <span>{"Small class sizes ensuring personalized attention"}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <img
              src="/modern-jamaican-high-school-building-with-students.jpg"
              alt="Learn More High School campus"
              className="rounded-lg shadow-lg w-full"
            />

            <div className="grid grid-cols-2 gap-4">
              {achievements.map((achievement, index) => {
                const Icon = achievement.icon
                return (
                  <Card key={index}>
                    <CardContent className="p-4 text-center">
                      <Icon className="h-8 w-8 text-primary mx-auto mb-2" />
                      <p className="font-semibold">{achievement.value}</p>
                      <p className="text-sm text-muted-foreground">{achievement.label}</p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
