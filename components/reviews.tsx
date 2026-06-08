import { FaQuoteLeft, FaStar } from 'react-icons/fa'

const reviews = [
  {
    name: 'Amina Hassan',
    role: 'Local Guide',
    text: 'Bariiska Ariha ee Qarni Restaurant waa mid ka mid ah kuwa ugu macaan Hargeysa, leh dhadhan qani ah, qayb deeqsi ah, iyo adeeg diirran oo soo dhoweyn leh..',
    rating: 5,
  },
  {
    name: 'Mohamed Yusuf',
    role: 'Regular Guest',
    text: 'Waxaan qoyskayga halkan keenaa toddobaad kasta. Jawigu waa mid raaxo leh, carruurtayduna waxay aad u jecel yihiin burger-ka iyo casiirrada cusub.',
    rating: 5,
  },
  {
    name: 'Sahra Ali',
    role: 'Food Blogger',
    text: 'Laga bilaabo quraacda canjeerada ilaa keegga Red Velvet, cunto kasta si qurux badan ayaa loo soo bandhigaa. Runtii waa luul ku yaal bartamaha magaalada.',
    rating: 5,
  },
  {
    name: 'Khalid Omar',
    role: 'Business Owner',
    text: 'Goob ku habboon kulamada. Shaqaale xirfad leh iyo Chicken Tikka Masala macaan. Aad ayaan u talinayaa.',
    rating: 5,
  },
  {
    name: 'Fadumo Jama',
    role: 'Visitor',
    text: 'Waxaan ka imid dibadda, waana ka helay si ka badan intii aan filayay. Dhadhan Soomaali oo asal ah iyo taabasho caalami ah. Waan soo laaban doonaa.',
    rating: 4,
  },
  {
    name: 'Abdirahman Nur',
    role: 'Coffee Lover',
    text: 'Cappuccino-ga iyo shaaha Soomaalidu waa qayb ka mid ah maalintayda. Jawi raaxo leh iyo tayo joogto ah oo heer sare ah..',
    rating: 5,
  },
]

export function Reviews() {
  return (
    <section id="reviews" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center" data-aos="fade-up">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            Testimonials
          </p>
          <h2 className="font-serif text-3xl font-bold text-balance md:text-4xl">
            What Our Guests Say
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-foreground/70">
            Real experiences from the people who make Qarni their home for great
            food.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, i) => (
            <div
              key={review.name}
              data-aos="fade-up"
              data-aos-delay={(i % 3) * 100}
              className="flex flex-col rounded-2xl border border-border bg-card p-7 transition-all hover:border-gold/50 hover:shadow-xl hover:shadow-black/30"
            >
              <FaQuoteLeft className="text-2xl text-gold/50" />
              <p className="mt-4 flex-1 leading-relaxed text-foreground/80">
                {review.text}
              </p>
              <div className="mt-6 flex gap-1">
                {Array.from({ length: 5 }).map((_, s) => (
                  <FaStar
                    key={s}
                    className={
                      s < review.rating ? 'text-gold' : 'text-muted-foreground/40'
                    }
                  />
                ))}
              </div>
              <div className="mt-5 flex items-center gap-3 border-t border-border pt-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/15 font-serif text-lg font-bold text-gold">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold leading-tight">{review.name}</p>
                  <p className="text-sm text-muted-foreground">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
