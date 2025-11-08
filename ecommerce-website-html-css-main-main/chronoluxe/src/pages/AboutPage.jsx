import React, { useState } from 'react'

export default function AboutPage() {
  const [open, setOpen] = useState('')
  const toggle = (key) => setOpen((prev) => (prev === key ? '' : key))

  return (
    <>
      {/* Hero style header inspired by Chronoluxe Official About */}
      <section className="relative isolate">
        <div
          className="h-[44vh] md:h-[54vh] w-full bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.pexels.com/photos/364822/pexels-photo-364822.jpeg?auto=compress&cs=tinysrgb&w=2100&h=1200&fit=crop')",
          }}
        >
          <div className="h-full w-full bg-black/65">
            <div className="mx-auto max-w-6xl h-full px-6 flex items-end pb-10">
              <div className="animate-[fadeIn_0.9s_ease-out]">
                <p className="tracking-wide text-xs text-gray-300 uppercase">About</p>
                <h1 className="font-serif text-4xl md:text-5xl text-gold-500">Lunvarre</h1>
                <p className="mt-2 text-gray-300 max-w-2xl">Timeless precision, refined for modern connoisseurs.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand story */}
      <section className="bg-white dark:bg-black py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-10 md:grid-cols-2 items-start">
            <div>
              <h2 className="font-serif text-3xl text-gray-900 dark:text-white">Our House Code</h2>
              <p className="mt-5 text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
                Lunvarre is a study in restraint and exactitude. We design and assemble watches that pair
                contemporary proportions with classical finishing—sapphire crystals, premium steels, and
                finely regulated movements. Every detail is intentional, every surface considered; luxury that whispers.
              </p>
            </div>
            <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/5 p-6">
              <div className="grid gap-4 sm:grid-cols-3 text-center">
                <div className="rounded-lg border border-black/10 dark:border-white/10 p-4">
                  <p className="text-xs uppercase text-gray-600 dark:text-gray-400">Pillars</p>
                  <p className="font-serif text-xl text-gray-900 dark:text-white">Craft</p>
                </div>
                <div className="rounded-lg border border-black/10 dark:border-white/10 p-4">
                  <p className="text-xs uppercase text-gray-600 dark:text-gray-400">Pillars</p>
                  <p className="font-serif text-xl text-gray-900 dark:text-white">Precision</p>
                </div>
                <div className="rounded-lg border border-black/10 dark:border-white/10 p-4">
                  <p className="text-xs uppercase text-gray-600 dark:text-gray-400">Pillars</p>
                  <p className="font-serif text-xl text-gray-900 dark:text-white">Proportion</p>
                </div>
              </div>
              <p className="mt-5 text-gray-600 dark:text-gray-400 text-sm">
                Design influence: curated luxury studio aesthetics and global watch culture, adapted for an
                e‑commerce experience focused on add‑to‑cart simplicity. Inspired by layouts like
                <a className="text-gold-500 hover:underline ml-1" href="https://chronoluxeofficial.com/about-us" target="_blank" rel="noreferrer">chronoluxeofficial.com/about-us</a>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Global presence style strip (cities) */}
      <section className="bg-white dark:bg-black py-8 border-t border-black/10 dark:border-white/10">
        <div className="mx-auto max-w-6xl px-6">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-gray-600 dark:text-gray-400">
            <li>Dhaka</li>
            <li>Singapore</li>
            <li>Dubai</li>
            <li>Los Angeles</li>
            <li>London</li>
          </ul>
        </div>
      </section>

      {/* FAQ tailored to a direct e‑commerce brand (no buy/sell/trade) */}
      <section className="bg-white dark:bg-black py-14 md:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <h3 className="font-serif text-3xl text-gray-900 dark:text-white">Frequently Asked Questions</h3>
          <div className="mt-6 divide-y divide-black/10 dark:divide-white/10 border border-black/10 dark:border-white/10 rounded-xl overflow-hidden">
            {[{
              key: 'shipping',
              q: 'Do you ship internationally?',
              a: 'Yes. Duties and taxes may apply depending on your country. Shipping options and estimates are shown at checkout.'
            }, {
              key: 'warranty',
              q: 'Is there a warranty?',
              a: 'All Chronoluxe watches include a limited warranty covering manufacturing defects. For details, see the documentation included with your watch.'
            }, {
              key: 'water',
              q: 'Are your watches water‑resistant?',
              a: 'Models include rated water resistance. Always check your specific model’s rating and avoid operating the crown under water.'
            }, {
              key: 'service',
              q: 'How often should I service my watch?',
              a: 'We recommend routine servicing based on use and environment, typically every 3–5 years for mechanical movements.'
            }].map(item => (
              <div key={item.key}>
                <button onClick={() => toggle(item.key)} className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-black/5 dark:hover:bg-white/5 transition">
                  <span className="text-gray-800 dark:text-gray-200">{item.q}</span>
                  <span className="text-gray-500 dark:text-gray-400">{open === item.key ? '–' : '+'}</span>
                </button>
                {open === item.key && (
                  <div className="px-5 pb-5 text-gray-700 dark:text-gray-400 text-sm">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(6px);} to { opacity: 1; transform: translateY(0);} }`}</style>
    </>
  )
}


