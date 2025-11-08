import React, { useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { watches } from '../data/watches'
import { useCart } from '../context/CartContext'
import { formatCurrency } from '../utils/currency'

export default function ProductDetails() {
  const { id } = useParams()
  const { add } = useCart()
  const product = useMemo(() => watches.find(w => w.id === id), [id])
  const recommended = useMemo(() => watches.filter(w => w.id !== id).slice(0, 4), [id])

  if (!product) {
    return (
      <section className="bg-white dark:bg-black min-h-[60vh] py-16">
        <div className="mx-auto max-w-4xl px-6">
          <p className="text-gray-600 dark:text-gray-300">Product not found.</p>
          <Link to="/" className="text-gold-500 hover:text-gold-400 hover:underline transition">Back to collection</Link>
        </div>
      </section>
    )
  }

  const msrp = Math.round(product.price * 1.25)
  const colorOptions = ['#111111', '#c8a970', '#e7e2d7']
  const specItems = [
    { label: 'Material', value: 'Stainless Steel' },
    { label: 'Crystal', value: 'Sapphire' },
    { label: 'Water Resistant', value: '50m' },
    { label: 'Warranty', value: '2 Years' },
  ]

  return (
    <section className="bg-gradient-to-b from-white via-white to-gray-50 dark:from-black dark:via-black dark:to-gray-900 min-h-screen py-12 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-0">
        <nav className="mb-12">
          <div className="flex items-center gap-2 text-xs md:text-sm uppercase tracking-[0.32em] text-gray-500 dark:text-gray-500">
            <Link to="/" className="hover:text-gold-500 transition">Home</Link>
            <span>/</span>
            <Link to="/collection" className="hover:text-gold-500 transition">Collection</Link>
            <span>/</span>
            <span className="text-gray-700 dark:text-gray-300">{product.name}</span>
          </div>
        </nav>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
          <div className="relative">
            <div className="sticky top-24">
              <div className="relative group">
                <div className="aspect-square flex items-center justify-center">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="max-h-full max-w-full object-contain drop-shadow-[0_32px_65px_rgba(0,0,0,0.32)] transition-transform duration-[900ms] ease-[cubic-bezier(.21,.68,.18,1.02)] group-hover:scale-[1.04]"
                  />
                </div>
                <div className="absolute -top-12 left-0">
                  <span className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.42em] text-gray-500 dark:text-gray-400">
                    <span className="block h-px w-8 bg-gold-500" />
                    {product.category}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <div className="space-y-8">
              <div>
                <h1 className="font-serif text-4xl md:text-[3.25rem] leading-[1.1] text-gray-900 dark:text-white">
                  {product.name}
                </h1>
                <p className="mt-3 text-sm uppercase tracking-[0.32em] text-gray-400">Timeless Mechanical Mastery</p>
              </div>

              <div>
                <div className="flex items-baseline gap-4">
                  <span className="text-4xl font-serif text-gold-500">{formatCurrency(product.price)}</span>
                  <span className="text-sm text-gray-400 line-through">{formatCurrency(msrp)}</span>
                </div>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Inclusive of all taxes & complimentary white-glove delivery</p>
              </div>

              <p className="text-base md:text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                A refined timepiece featuring premium stainless steel, sapphire crystal, and a high-precision movement.
                Built for longevity with water resistance and hand-finished detailing crafted by master horologists.
              </p>

              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-gray-500">Colorway</p>
                <div className="mt-3 flex items-center gap-3">
                  {colorOptions.map((hex, index) => (
                    <button
                      key={hex}
                      type="button"
                      className={`h-10 w-10 rounded-full border border-transparent transition-transform duration-300 ${index === 0 ? 'ring-2 ring-offset-2 ring-gold-500 ring-offset-white dark:ring-offset-black' : 'hover:-translate-y-1'}`}
                      style={{ backgroundColor: hex }}
                      aria-label={`Color option ${index + 1}`}
                    />
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {specItems.map(spec => (
                  <div key={spec.label} className="rounded-2xl border border-gray-200 dark:border-white/10 px-4 py-5 bg-white/70 dark:bg-white/5">
                    <p className="text-[11px] uppercase tracking-[0.35em] text-gray-400">{spec.label}</p>
                    <p className="mt-2 text-sm font-medium text-gray-900 dark:text-white">{spec.value}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4 pt-3">
                <button
                  onClick={() => add(product)}
                  className="flex-1 rounded-full bg-gold-500 text-black px-8 py-4 text-sm font-semibold tracking-[0.24em] uppercase hover:bg-gold-400 transition-all duration-300"
                >
                  Add to Cart
                </button>
                <Link
                  to="/collection"
                  className="flex-1 rounded-full border border-gray-300 dark:border-gray-700 px-8 py-4 text-center text-sm font-medium uppercase tracking-[0.22em] text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                >
                  Continue Shopping
                </Link>
              </div>

              <div className="pt-6 border-t border-gray-200 dark:border-gray-800">
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li>• Complimentary worldwide shipping</li>
                  <li>• 30-day atelier returns & concierge support</li>
                  <li>• Certified authenticity & lifetime servicing program</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {recommended.length > 0 && (
          <section className="mt-20">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-2xl text-gray-900 dark:text-white">Similar Creations</h2>
              <Link to="/collection" className="text-sm text-gold-600 hover:text-gold-500 tracking-[0.24em] uppercase">View All</Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {recommended.map(item => (
                <Link
                  key={item.id}
                  to={`/product/${item.id}`}
                  className="group rounded-2xl border border-gray-200/60 dark:border-white/5 bg-white/80 dark:bg-black/40 backdrop-blur-sm p-5 hover:-translate-y-1 hover:shadow-xl transition duration-300"
                >
                  <div className="aspect-square rounded-xl bg-black/5 overflow-hidden">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover transition duration-500 group-hover:scale-105" />
                  </div>
                  <div className="mt-4">
                    <p className="font-serif text-lg text-gray-900 dark:text-white">{item.name}</p>
                    <p className="mt-1 text-sm text-gold-600">{formatCurrency(item.price)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </section>
  )
}


