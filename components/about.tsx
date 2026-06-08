import { FiAward, FiHeart } from 'react-icons/fi'

const stats = [
  { value: '10+', label: 'Years of Service' },
  { value: '50+', label: 'Signature Dishes' },
  { value: '5K+', label: 'Happy Guests' },
]

export function About() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        <div data-aos="fade-right" className="relative">
          <div className="overflow-hidden rounded-2xl">
            <img
              src="/images/about.png"
              alt="Elegant interior of Qarni Restaurant"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden rounded-xl border border-gold/30 bg-card px-8 py-6 shadow-xl shadow-black/40 sm:block">
            <p className="font-serif text-3xl font-bold text-gold">Est.</p>
            <p className="text-sm text-muted-foreground">Family Tradition</p>
          </div>
        </div>

        <div data-aos="fade-left">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            Our Story
          </p>
          <h2 className="font-serif text-3xl font-bold leading-tight text-balance md:text-4xl">
            A Taste of Tradition, A Touch of Luxury
          </h2>
          <p className="mt-6 leading-relaxed text-foreground/75">
         Waxay ku taallaa Ex Control, Hargeysa, Makhaayadda Qarni waxaa lagu aasaasay himilo ah in dadka lagu mideeyo cunto tayo sare leh iyo martigelin wanaagsan. Waxaan isku darnaa cuntooyinka dhaqanka Soomaaliyeed ee la jecel yahay iyo cuntooyin caalami ah oo si heer sare ah loo diyaariyo, iyadoo
          laguugu adeegayo jawi diirran oo ku habboon qoysaska.
          </p>
          <p className="mt-4 leading-relaxed text-foreground/75">
         Cunto kasta waxaa lagu diyaariyaa waxyaabo cusub oo tayo leh, waxaana si taxaddar leh u diyaariya kooxdayada xirfadlayaasha ah. Hadafkayagu waa in marti kasta ay hesho dhadhan wanaagsan, 
         adeeg heer sare ah, iyo waayo-aragnimo lagu xasuusto.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <div className="flex items-start gap-3">
              <FiHeart className="mt-1 shrink-0 text-xl text-gold" />
              <div>
                <p className="font-semibold">Fresh Ingredients</p>
                <p className="text-sm text-muted-foreground">
                  Sourced daily for quality.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <FiAward className="mt-1 shrink-0 text-xl text-gold" />
              <div>
                <p className="font-semibold">Excellent Service</p>
                <p className="text-sm text-muted-foreground">
                  A team that cares.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-8">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-serif text-3xl font-bold text-gold">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
