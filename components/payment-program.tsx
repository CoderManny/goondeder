import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CreditCard, Calendar, Percent, CheckCircle } from "lucide-react"

export function PaymentProgram() {
  const paymentOptions = [
    {
      id: "bi-payment",
      title: "Bi-Payment Plan",
      description: "Split your fees into two convenient payments",
      discount: "5%",
      icon: CreditCard,
      features: [
        "Two equal payments per academic year",
        "Payment due at start of each semester",
        "Automatic 5% discount applied",
        "No additional processing fees",
      ],
      popular: false,
    },
    {
      id: "tri-payment",
      title: "Tri-Payment Plan",
      description: "Spread costs across three manageable payments",
      discount: "7.5%",
      icon: Calendar,
      features: [
        "Three equal payments per academic year",
        "Flexible payment schedule",
        "Enhanced 7.5% discount",
        "Payment reminders included",
      ],
      popular: true,
    },
    {
      id: "e-full-payment",
      title: "E-Full Payment",
      description: "Pay in full electronically for maximum savings",
      discount: "10%",
      icon: Percent,
      features: [
        "Single electronic payment",
        "Maximum 10% discount",
        "Immediate enrollment confirmation",
        "Priority registration benefits",
      ],
      popular: false,
    },
  ]

  return (
    <section id="program" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="secondary" className="mb-4">
            Fee Payment Initiative Program 2025-26
          </Badge>
          <h2 className="text-3xl lg:text-4xl font-bold text-balance">Choose Your Payment Plan</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            {
              "We understand that every family has different financial needs. Our flexible payment options make quality education more accessible while rewarding early commitment."
            }
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {paymentOptions.map((option) => {
            const Icon = option.icon
            return (
              <Card
                key={option.id}
                className={`relative ${option.popular ? "ring-2 ring-primary shadow-lg scale-105" : ""}`}
              >
                {option.popular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary">Most Popular</Badge>
                )}

                <CardHeader className="text-center pb-4">
                  <div className="mx-auto h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{option.title}</CardTitle>
                  <CardDescription className="text-base">{option.description}</CardDescription>
                  <div className="pt-4">
                    <span className="text-3xl font-bold text-primary">{option.discount}</span>
                    <span className="text-muted-foreground ml-1">discount</span>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <ul className="space-y-3">
                    {option.features.map((feature, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button className="w-full mt-6" variant={option.popular ? "default" : "outline"}>
                    Select {option.title}
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="mt-16 text-center">
          <Card className="max-w-2xl mx-auto p-6 bg-muted/50">
            <h3 className="text-lg font-semibold mb-2">Need Help Choosing?</h3>
            <p className="text-muted-foreground mb-4">
              {
                "Our financial aid counselors are here to help you select the best payment option for your family's needs."
              }
            </p>
            <Button variant="outline">Schedule a Consultation</Button>
          </Card>
        </div>
      </div>
    </section>
  )
}
