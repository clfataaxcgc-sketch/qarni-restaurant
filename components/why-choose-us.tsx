import {
  FiClock,
  FiHome,
  FiSmile,
  FiStar,
  FiUsers,
} from 'react-icons/fi'
import { GiFruitBowl } from 'react-icons/gi'

const features = [
  {
    icon: GiFruitBowl,
    title: 'Fresh Ingredients',
    desc: 'Locally sourced, premium produce selected fresh every single day.',
  },
  {
    icon: FiClock,
    title: 'Fast Service',
    desc: 'Hot, delicious meals served promptly without compromising quality.',
  },
  {
    icon: FiHome,
    title: 'Comfortable Environment',
    desc: 'A warm, elegant space designed for relaxation and great conversation.',
  },
  {
    icon: FiUsers,
    title: 'Family Friendly',
    desc: 'A welcoming atmosphere where guests of all ages feel at home.',
  },
  {
    icon: FiSmile,
    title: 'Professional Staff',
    desc: 'A dedicated team committed to making every visit memorable.',
  },
  {
    icon: FiStar,
    title: 'Exceptional Quality',
    desc: 'Consistently outstanding dishes that keep our guests coming back.',
  },
]

export function WhyChooseUs() {
  return (
    <section id="why" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center" data-aos="fade-up">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            Why Choose Us
          </p>
          <h2 className="font-serif text-3xl font-bold text-balance md:text-4xl">
            The Qarni Difference
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-foreground/70">
            More than a meal — an experience built on quality, care, and
            community.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              data-aos="fade-up"
              data-aos-delay={i * 80}
              className="group rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/60 hover:shadow-xl hover:shadow-black/30"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 text-2xl text-gold transition-colors group-hover:bg-gold group-hover:text-primary-foreground">
                <feature.icon />
              </div>
              <h3 className="mt-6 font-serif text-xl font-bold">
                {feature.title}
              </h3>
              <p className="mt-3 leading-relaxed text-foreground/70">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
