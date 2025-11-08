import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-black border-t border-black/10 dark:border-white/10" id="contact">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <h3 className="font-serif text-2xl text-gold-500">Lunvarre</h3>
            <p className="mt-2 text-gray-600 dark:text-gray-400 text-sm">Timeless Precision. Eternal Elegance.</p>
          </div>
          <div className="flex gap-6 text-sm">
            <a href="#about" className="hover:text-gold-500 transition">About</a>
            <a href="#contact" className="hover:text-gold-500 transition">Contact</a>
            <a href="#privacy" className="hover:text-gold-500 transition">Privacy Policy</a>
          </div>
          <div className="flex items-center gap-4">
            <a aria-label="Instagram" href="#" className="hover:text-gold-500 transition">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M7.5 2A5.5 5.5 0 002 7.5v9A5.5 5.5 0 007.5 22h9a5.5 5.5 0 005.5-5.5v-9A5.5 5.5 0 0016.5 2h-9zM12 7a5 5 0 110 10 5 5 0 010-10zm6.25.75a1.25 1.25 0 110 2.5 1.25 1.25 0 010-2.5z"/></svg>
            </a>
            <a aria-label="Facebook" href="#" className="hover:text-gold-500 transition">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M13.5 9.5V7.75c0-.69.56-1.25 1.25-1.25h1.25V3h-2.5A3.75 3.75 0 0010.25 6.75V9.5H8v3h2.25V21h3.25v-8.5H16l.5-3h-2.75z"/></svg>
            </a>
            <a aria-label="Twitter" href="#" className="hover:text-gold-500 transition">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M22 5.92a8.2 8.2 0 01-2.36.65 4.11 4.11 0 001.8-2.27 8.22 8.22 0 01-2.6.99 4.1 4.1 0 00-7 3.74A11.65 11.65 0 013 5.15a4.1 4.1 0 001.27 5.47 4.07 4.07 0 01-1.86-.51v.05a4.1 4.1 0 003.29 4.02 4.1 4.1 0 01-1.85.07 4.1 4.1 0 003.83 2.84A8.23 8.23 0 012 19.54a11.62 11.62 0 006.29 1.84c7.55 0 11.68-6.26 11.68-11.68 0-.18-.01-.36-.02-.53A8.35 8.35 0 0022 5.92z"/></svg>
            </a>
          </div>
        </div>
        <p className="mt-8 text-center text-xs text-gray-500">Copyright © 2025 Lunvarre. All Rights Reserved.</p>
      </div>
    </footer>
  )
}


