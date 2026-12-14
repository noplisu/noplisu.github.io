'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useTheme } from './theme-provider'

import { CV_PDF_PATH } from '@/data/profile'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems: { href: string; label: string; download?: boolean }[] = [
    { href: '/#experience', label: 'Experience' },
    { href: '/#projects', label: 'Work' },
    { href: '/#skills', label: 'Skills' },
    { href: '/#blog', label: 'Blog' },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled
        ? 'bg-canvas/85 backdrop-blur-lg border-b border-line'
        : 'bg-canvas/85 backdrop-blur-lg border-b border-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link 
            href="/" 
            className="flex items-center space-x-2 group"
          >
            <img 
              key={theme}
              src={theme === 'dark' ? '/logo-dark.svg' : '/logo.svg'} 
              alt="Grzegorz Lisowski" 
              width={40} 
              height={40} 
              className="transition-opacity duration-300"
            />
            <span className="font-bold text-lg sm:text-xl text-ink">
              Grzegorz Lisowski
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) =>
              item.download ? (
                <a
                  key={item.href}
                  href={item.href}
                  download
                  className="text-sm font-medium text-muted hover:text-ink transition-colors"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-muted hover:text-ink transition-colors"
                >
                  {item.label}
                </Link>
              )
            )}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg transition-colors hover:bg-surface text-muted hover:text-ink"
              aria-label="Toggle dark mode"
            >
              {theme === 'dark' ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>
            <Link
              href="/#contact-form"
              className="text-sm font-semibold text-ink px-4 py-2 rounded-lg border border-line hover:border-muted transition-colors"
            >
              Hire me
            </Link>
          </div>

          {/* Mobile menu button and theme toggle */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg transition-colors hover:bg-surface text-muted hover:text-ink"
              aria-label="Toggle dark mode"
            >
              {theme === 'dark' ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg transition-colors hover:bg-surface"
              aria-label="Toggle mobile menu"
            >
              <div className="w-6 h-6 flex flex-col justify-center space-y-1">
                <span className={`block h-0.5 w-6 bg-ink transition-all duration-300 ${
                  isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''
                }`}></span>
                <span className={`block h-0.5 w-6 bg-ink transition-all duration-300 ${
                  isMobileMenuOpen ? 'opacity-0' : ''
                }`}></span>
                <span className={`block h-0.5 w-6 bg-ink transition-all duration-300 ${
                  isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''
                }`}></span>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className={`md:hidden transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="py-4 mb-4 space-y-1 bg-canvas rounded-lg mt-2 border border-line">
            {navItems.map((item) =>
              item.download ? (
                <a
                  key={item.href}
                  href={item.href}
                  download
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-3 text-body hover:bg-surface hover:text-ink rounded-lg transition-colors font-medium"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-3 text-body hover:bg-surface hover:text-ink rounded-lg transition-colors font-medium"
                >
                  {item.label}
                </Link>
              )
            )}
            <Link
              href="/#contact-form"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block mx-4 mt-3 px-6 py-3 rounded-lg border border-line text-ink font-semibold text-center hover:border-muted transition-colors"
            >
              Hire me
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
