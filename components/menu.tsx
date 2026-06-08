'use client'

import { useState } from 'react'

type Item = { name: string; price: string }
type Category = {
  id: string
  label: string
  image: string
  items: Item[]
}

const categories: Category[] = [
  {
    id: 'breakfast',
    label: 'Breakfast',
    image: '/images/menu-breakfast.png',
    items: [
      { name: 'Canjeero & Suqaar', price: '$5' },
      { name: 'English Breakfast', price: '$8' },
      { name: 'Omelette Special', price: '$6' },
    ],
  },
  {
    id: 'main',
    label: 'Main Courses',
    image: '/images/menu-main.png',
    items: [
      { name: 'Chicken Steak', price: '$11' },
      { name: 'Beef Steak', price: '$11' },
      { name: 'Fish Fillet', price: '$11' },
      { name: 'Goat Biryani', price: '$10' },
      { name: 'Chicken Tikka Masala', price: '$11' },
    ],
  },
  {
    id: 'fastfood',
    label: 'Fast Food',
    image: '/images/menu-fastfood.png',
    items: [
      { name: 'Beef Burger', price: '$8' },
      { name: 'Chicken Burger', price: '$7' },
      { name: 'Shawarma', price: '$6' },
      { name: 'Pizza Special', price: '$9' },
    ],
  },
  {
    id: 'drinks',
    label: 'Drinks',
    image: '/images/menu-drinks.png',
    items: [
      { name: 'Fresh Mango Juice', price: '$3' },
      { name: 'Orange Juice', price: '$3' },
      { name: 'Mojito', price: '$4' },
      { name: 'Cappuccino', price: '$3' },
      { name: 'Somali Tea', price: '$2' },
    ],
  },
  {
    id: 'desserts',
    label: 'Desserts',
    image: '/images/menu-desserts.png',
    items: [
      { name: 'Chocolate Cake', price: '$3' },
      { name: 'Red Velvet Cake', price: '$3' },
      { name: 'Oreo Cake', price: '$3' },
    ],
  },
]

export function Menu() {
  const [active, setActive] = useState(categories[1].id)
  const current = categories.find((c) => c.id === active)!

  return (
    <section id="menu" className="bg-card/40 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center" data-aos="fade-up">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            Our Menu
          </p>
          <h2 className="font-serif text-3xl font-bold text-balance md:text-4xl">
            Crafted to Delight Every Palate
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-foreground/70">
            From hearty breakfasts to sweet endings, explore our carefully
            curated selection.
          </p>
        </div>

        {/* Category tabs */}
        <div
          className="mt-10 flex flex-wrap justify-center gap-3"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActive(cat.id)}
              className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-all ${
                active === cat.id
                  ? 'bg-gold text-primary-foreground'
                  : 'border border-border text-foreground/70 hover:border-gold hover:text-gold'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Featured image + items */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:items-center">
          <div
            key={current.id}
            data-aos="zoom-in"
            className="overflow-hidden rounded-2xl"
          >
            <img
              src={current.image || '/placeholder.svg'}
              alt={`${current.label} at Qarni Restaurant`}
              className="h-72 w-full object-cover transition-transform duration-700 hover:scale-105 md:h-[26rem]"
            />
          </div>

          <div className="flex flex-col gap-3">
            {current.items.map((item, i) => (
              <div
                key={item.name}
                data-aos="fade-left"
                data-aos-delay={i * 60}
                className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-card px-5 py-4 transition-all hover:border-gold/60 hover:shadow-lg hover:shadow-black/30"
              >
                <span className="font-medium text-foreground transition-colors group-hover:text-gold">
                  {item.name}
                </span>
                <span className="shrink-0 font-serif text-lg font-bold text-gold">
                  {item.price}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
