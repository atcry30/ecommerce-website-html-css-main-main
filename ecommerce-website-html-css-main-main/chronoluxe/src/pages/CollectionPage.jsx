import React, { useEffect, useMemo, useState } from 'react'
import ProductGrid from '../components/ProductGrid'
import { watches } from '../data/watches'
import { useSearchParams } from 'react-router-dom'

export default function CollectionPage() {
  const categories = useMemo(() => {
    const set = new Set(watches.map(w => w.category))
    return ['All', ...Array.from(set)]
  }, [])

  const [searchParams] = useSearchParams()
  const [active, setActive] = useState('All')

  // sync initial and subsequent changes from query param ?category=...
  useEffect(() => {
    const qp = searchParams.get('category')
    if (qp && categories.includes(qp)) {
      setActive(qp)
    } else if (qp === 'All') {
      setActive('All')
    }
  }, [searchParams, categories])
  const filtered = useMemo(() => (
    active === 'All' ? watches : watches.filter(w => w.category === active)
  ), [active])

  return (
    <section className="bg-white dark:bg-black py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-8 md:mb-10">
          <h1 className="font-serif text-3xl md:text-4xl text-gray-900 dark:text-white">The Collection</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Browse by category.</p>
        </div>
        <div className="mb-8 flex flex-wrap gap-3">
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={(active === c
                ? 'bg-gold-500 text-black border-gold-500'
                : 'bg-transparent text-gray-800 dark:text-gray-200 border-black/15 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/5 hover:text-black dark:hover:text-white') +
                ' rounded-full border px-4 py-2 text-sm transition'}
            >
              {c}
            </button>
          ))}
        </div>
        <ProductGrid productsOverride={filtered} />
      </div>
    </section>
  )
}


