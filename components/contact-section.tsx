import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Mail, Phone, MapPin, ExternalLink, FileText, Building } from "lucide-react"

export function ContactSection() {
  const contactLinks = [
    {
      title: "Board Chairman",
      name: "Dr. Marcus Thompson",
      email: "chairman@learnmorehigh.edu.jm",
      phone: "+1 (876) 555-0123",
      icon: Building,
    },
    {
      title: "School Principal",
      name: "Mrs. Sandra Williams",
      email: "principal@learnmorehigh.edu.jm",
      phone: "+1 (876) 555-0124",
      icon: Mail,
    },
  ]

  const resourceLinks = [
    {
      title: "School Brochure 2025-26",
      description: "Complete information about our programs and facilities",
      url: "/documents/school-brochure-2025-26.pdf",
      icon: FileText,
    },
    {
      title: "Ministry of Education Jamaica",
      description: "Official government education portal",
      url: "https://www.moey.gov.jm",
      icon: ExternalLink,
      external: true,
    },
    {
      title: "CSEC Examination Board",
      description: "Caribbean Secondary Education Certificate information",
      url: "https://www.cxc.org",
      icon: ExternalLink,
      external: true,
    },
  ]

  return (
    <section id="contact" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="secondary">Get in Touch</Badge>
          <h2 className="text-3xl lg:text-4xl font-bold text-balance">Contact Information & Resources</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            {
              "Have questions about our Fee Payment Initiative Program? Our leadership team is here to help you navigate your educational journey."
            }
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Details */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">Leadership Contacts</h3>

            {contactLinks.map((contact, index) => {
              const Icon = contact.icon
              return (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{contact.title}</CardTitle>
                        <CardDescription>{contact.name}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <a href={`mailto:${contact.email}`} className="text-primary hover:underline">
                        {contact.email}
                      </a>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <a href={`tel:${contact.phone}`} className="text-primary hover:underline">
                        {contact.phone}
                      </a>
                    </div>
                  </CardContent>
                </Card>
              )
            })}

            {/* School Address */}
            <Card>
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">School Address</CardTitle>
                    <CardDescription>Visit our campus</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <address className="not-italic text-muted-foreground">
                  123 Education Drive
                  <br />
                  New Kingston, Kingston 10
                  <br />
                  Jamaica, West Indies
                </address>
              </CardContent>
            </Card>
          </div>

          {/* Resource Links */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">Helpful Resources</h3>

            {resourceLinks.map((resource, index) => {
              const Icon = resource.icon
              return (
                <Card key={index} className="group hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1 space-y-2">
                        <h4 className="font-semibold group-hover:text-primary transition-colors">{resource.title}</h4>
                        <p className="text-sm text-muted-foreground">{resource.description}</p>
                        <Button variant="outline" size="sm" className="mt-3 bg-transparent" asChild>
                          <a
                            href={resource.url}
                            target={resource.external ? "_blank" : undefined}
                            rel={resource.external ? "noopener noreferrer" : undefined}
                          >
                            {resource.external ? "Visit Website" : "Download"}
                            {resource.external && <ExternalLink className="ml-2 h-3 w-3" />}
                          </a>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}

            {/* Quick Navigation */}
            <Card className="bg-primary/5">
              <CardHeader>
                <CardTitle className="text-lg">Quick Navigation</CardTitle>
                <CardDescription>Jump to different sections of our website</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" size="sm" asChild>
                    <a href="#program">Payment Plans</a>
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <a href="#about">About School</a>
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <a href="#contact">Contact Info</a>
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <a href="#top">Back to Top</a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
