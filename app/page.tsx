import { AosProvider } from '@/components/aos-provider'
import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Menu } from '@/components/menu'
import { WhyChooseUs } from '@/components/why-choose-us'
import { Gallery } from '@/components/gallery'
import { Reviews } from '@/components/reviews'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'
import { WhatsAppFloat } from '@/components/whatsapp-float'

export default function Page() {
  return (
    <AosProvider>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <WhyChooseUs />
        <Gallery />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </AosProvider>
  )
}
