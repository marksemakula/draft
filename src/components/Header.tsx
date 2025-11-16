"use client"

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) setIsScrolled(true)
      else setIsScrolled(false)

      const sections = ['home', 'coming-soon']
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const el = document.getElementById(section)
        if (el && scrollPosition >= el.offsetTop) {
          setActiveSection(section)
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId)
    if (el) {
      window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' })
      setIsMenuOpen(false)
    }
  }

  return (
    <header className={`main-header ${isScrolled ? 'scrolled' : ''}`}>
      {/* Mini top detail (empty - label removed) */}
      <div className="mini-top" aria-hidden="true"></div>
      <div className="header-container container">
        <div className="logo logo-left">
          <h1>
            <strong className="logo-brand">INZOZI</strong>{' '}
            <span className="logo-sub">Partners</span>
          </h1>
        </div>

        <nav className={`main-nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <ul>
            <li>
              <a
                href="#home"
                className={activeSection === 'home' ? 'active' : ''}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection('home')
                }}
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#coming-soon"
                className={activeSection === 'coming-soon' ? 'active' : ''}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection('coming-soon')
                }}
              >
                Coming Soon
              </a>
            </li>
          </ul>
        </nav>

        <div className="actions">
          <Link href="/contact" className="quote-btn">Get a Quote</Link>
        </div>

        <button
          className="menu-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  )
}