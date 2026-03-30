import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { PaymentProgram } from "@/components/payment-program"
import { SchoolInfo } from "@/components/school-info"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <PaymentProgram />
        <SchoolInfo />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
