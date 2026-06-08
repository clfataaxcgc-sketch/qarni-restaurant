const images = [
  { src: '/images/gallery-1.png', alt: 'Qarni Restaurant interior', span: 'lg:row-span-2' },
  { src: '/images/gallery-2.png', alt: 'Beautifully plated main dish', span: '' },
  { src: '/images/gallery-3.png', alt: 'Family dining at Qarni Restaurant', span: '' },
  { src: '/images/gallery-4.png', alt: 'Coffee and dessert', span: '' },
  { src: '/images/gallery-5.png', alt: 'Chef plating a gourmet dish', span: '' },
  { src: '/images/gallery-6.png', alt: 'Fresh juices and beverages', span: 'lg:col-span-2' },
]

export function Gallery() {
  return (
    <section id="gallery" className="bg-card/40 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center" data-aos="fade-up">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            Gallery
          </p>
          <h2 className="font-serif text-3xl font-bold text-balance md:text-4xl">
            Moments at Qarni
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-foreground/70">
            A glimpse into our interior, our dishes, and the joy of dining
            together.
          </p>
        </div>

        <div className="mt-12 grid auto-rows-[220px] grid-cols-2 gap-4 lg:grid-cols-3">
          {images.map((img, i) => (
            <div
              key={img.src}
              data-aos="zoom-in"
              data-aos-delay={i * 60}
              className={`group relative overflow-hidden rounded-2xl ${img.span}`}
            >
              <img
                src={img.src || '/placeholder.svg'}
                alt={img.alt}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
