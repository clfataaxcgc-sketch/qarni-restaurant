'use client'

import { useState } from 'react'
import { FiClock, FiMapPin, FiPhone, FiSend } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'

const PHONE = '+252 63 8425642'
const PHONE_RAW = '252638425642'

export function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <section id="contact" className="bg-card/40 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center" data-aos="fade-up">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            Get in Touch
          </p>
          <h2 className="font-serif text-3xl font-bold text-balance md:text-4xl">
            Visit Us or Reserve a Table
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-foreground/70">
            We would love to welcome you. Reach out, drop by, or send us a
            message.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {/* Info + map */}
          <div data-aos="fade-right" className="flex flex-col gap-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <InfoCard icon={FiMapPin} title="Location">
                Ex Control, Hargeisa, Somaliland
              </InfoCard>
              <InfoCard icon={FiPhone} title="Phone">
                <a href={`tel:${PHONE_RAW}`} className="hover:text-gold">
                  {PHONE}
                </a>
              </InfoCard>
              <InfoCard icon={FiClock} title="Opening Hours">
                Daily · 7:00 AM – 12:00 AM
              </InfoCard>
              <InfoCard icon={FaWhatsapp} title="WhatsApp">
                Quick replies, daily
              </InfoCard>
            </div>

            <a
              href={`https://wa.me/${PHONE_RAW}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 font-semibold text-black transition-transform hover:scale-[1.02]"
            >
              <FaWhatsapp className="text-xl" />
              Chat on WhatsApp
            </a>

            <div className="overflow-hidden rounded-2xl border border-border">
              <iframe
                title="Qarni Restaurant location in Hargeisa"
                src="https://www.google.com/maps?q=Hargeisa,Somaliland&output=embed"
                className="h-64 w-full grayscale-[0.3]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Contact form */}
          <div data-aos="fade-left">
            <form
              onSubmit={handleSubmit}
              className="flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-7"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Full Name" id="name" placeholder="Your name" />
                <Field
                  label="Phone"
                  id="phone"
                  type="tel"
                  placeholder="Your phone"
                />
              </div>
              <Field
                label="Email"
                id="email"
                type="email"
                placeholder="you@example.com"
              />
              <div className="flex flex-1 flex-col gap-2">
                <label
                  htmlFor="message"
                  className="text-sm font-medium text-foreground/80"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  placeholder="Tell us how we can help..."
                  className="flex-1 resize-none rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-gold"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-gold px-6 py-3.5 font-semibold text-primary-foreground transition-transform hover:scale-[1.02]"
              >
                {submitted ? (
                  'Message Sent. Thank you!'
                ) : (
                  <>
                    <FiSend />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

function InfoCard({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-gold/15 text-xl text-gold">
        <Icon />
      </div>
      <p className="mt-4 font-semibold">{title}</p>
      <p className="mt-1 text-sm text-foreground/70">{children}</p>
    </div>
  )
}

function Field({
  label,
  id,
  type = 'text',
  placeholder,
}: {
  label: string
  id: string
  type?: string
  placeholder?: string
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-foreground/80">
        {label}
      </label>
      <input
        id={id}
        type={type}
        required
        placeholder={placeholder}
        className="rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-gold"
      />
    </div>
  )
}
