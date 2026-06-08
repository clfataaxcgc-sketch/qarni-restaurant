import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaWhatsapp,
  FaXTwitter,
} from 'react-icons/fa6'
import { FiClock, FiMapPin, FiPhone } from 'react-icons/fi'

const quickLinks = [
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Why Us', href: '#why' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
]

const socials = [
  { icon: FaFacebookF, href: '#', label: 'Facebook' },
  { icon: FaInstagram, href: '#', label: 'Instagram' },
  { icon: FaXTwitter, href: '#', label: 'X' },
  { icon: FaTiktok, href: '#', label: 'TikTok' },
  { icon: FaWhatsapp, href: 'https://wa.me/252638425642', label: 'WhatsApp' },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex flex-col leading-none">
              <span className="font-serif text-2xl font-bold text-gold">
                Qarni
              </span>
              <span className="text-[0.6rem] uppercase tracking-[0.35em] text-muted-foreground">
                Restaurant
              </span>
            </div>
            <p className="mt-5 max-w-xs leading-relaxed text-foreground/70">
              Exceptional taste and a memorable experience in the heart of
              Hargeisa, Somaliland.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground/70 transition-colors hover:border-gold hover:bg-gold hover:text-primary-foreground"
                >
                  <social.icon />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-serif text-lg font-bold">Quick Links</h3>
            <ul className="mt-5 flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-foreground/70 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg font-bold">Contact</h3>
            <ul className="mt-5 flex flex-col gap-4 text-foreground/70">
              <li className="flex items-start gap-3">
                <FiMapPin className="mt-1 shrink-0 text-gold" />
                Ex Control, Hargeisa, Somaliland
              </li>
              <li className="flex items-start gap-3">
                <FiPhone className="mt-1 shrink-0 text-gold" />
                <a href="tel:252638425642" className="hover:text-gold">
                  +252 63 8425642
                </a>
              </li>
              <li className="flex items-start gap-3">
                <FiClock className="mt-1 shrink-0 text-gold" />
                Daily · 7:00 AM – 12:00 AM
              </li>
            </ul>
          </div>

          {/* Hours highlight */}
          <div className="rounded-2xl border border-gold/30 bg-card p-7">
            <h3 className="font-serif text-lg font-bold text-gold">
              Open Every Day
            </h3>
            <p className="mt-3 leading-relaxed text-foreground/70">
              Join us for breakfast, lunch, dinner, and everything in between.
            </p>
            <p className="mt-4 font-serif text-2xl font-bold">
              7:00 AM – 12:00 AM
            </p>
            <a
              href="#contact"
              className="mt-5 inline-block rounded-full bg-gold px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105"
            >
              Reserve a Table
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-border pt-8 text-sm text-muted-foreground sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} Qarni Restaurant. All rights
            reserved.
          </p>
          <p>Hargeisa, Somaliland</p>
        </div>
      </div>
    </footer>
  )
}
