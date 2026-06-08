import { FiArrowRight, FiPhone } from 'react-icons/fi'

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero.png"
          alt="Premium Somali and international dishes served at Qarni Restaurant"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-background/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/60 to-background" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <p
          data-aos="fade-down"
          className="mb-4 inline-block rounded-full border border-gold/40 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.3em] text-gold"
        >
          Hargeisa, Somaliland
        </p>
        <h1
          data-aos="fade-up"
          className="font-serif text-4xl font-bold leading-tight text-balance text-foreground sm:text-5xl md:text-7xl"
        >
          Welcome to <span className="text-gold">Qarni</span> Restaurant
        </h1>
        <p
          data-aos="fade-up"
          data-aos-delay="150"
          className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-foreground/75 md:text-lg"
        >Dhadhan gaar ah, waayo-aragnimo xusuus leh. Ku dhadhami cunto Soomaali iyo caalami ah oo sax ah oo laga sameeyay waxyaabo cusub.
        </p>

        <div
          data-aos="fade-up"
          data-aos-delay="300"
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#menu"
            className="group inline-flex items-center gap-2 rounded-full bg-gold px-8 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105"
          >
            View Menu
            <FiArrowRight className="transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-foreground/30 px-8 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-gold hover:text-gold"
          >
            <FiPhone />
            Contact Us
          </a>
        </div>

        <p
          data-aos="fade-up"
          data-aos-delay="450"
          className="mt-10 text-sm text-muted-foreground"
        >
          Open Daily · 7:00 AM – 12:00 AM
        </p>
      </div>
    </section>
  )
}
