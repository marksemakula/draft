"use client"

import Link from 'next/link'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export default function Footer() {
  const [email, setEmail] = useState('')

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle subscription
    console.log('Subscribe:', email)
    setEmail('')
  }

  const partnerLogos = [
    { name: 'Spotify', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Spotify_icon.svg/1024px-Spotify_icon.svg.png' },
    { name: 'Microsoft', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/1024px-Microsoft_logo.svg.png' },
    { name: 'Google', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/1024px-Google_2015_logo.svg.png' },
    { name: 'Amazon', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/2560px-Amazon_logo.svg.png' },
  ]

  return (
    <footer className="bg-white text-black">
      {/* Partners Carousel Section */}
      <div className="py-16 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-center mb-12 text-[var(--corporate-primary)]">
            Our Partners
          </h2>
          <div className="relative">
            <div className="flex animate-[scroll_30s_linear_infinite] hover:[animation-play-state:paused]">
              {[...partnerLogos, ...partnerLogos].map((logo, index) => (
                <div
                  key={`${logo.name}-${index}`}
                  className="flex-shrink-0 w-48 h-32 mx-4 bg-white rounded-lg shadow-md flex items-center justify-center p-6 transition-all hover:shadow-xl hover:-translate-y-1"
                >
                  <img
                    src={logo.src}
                    alt={logo.name}
                    className="max-w-full max-h-16 object-contain grayscale hover:grayscale-0 transition-all"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-semibold mb-6 relative pb-3 text-[#7a0000]">
              INZOZI Partners
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-[var(--corporate-secondary)]"></span>
            </h3>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Bespoke advisory services to individuals and organizations. We combine craftsmanship with technology to deliver excellence.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-black hover:text-[var(--corporate-secondary)] transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href="#" className="hover:text-[var(--corporate-secondary)] transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
              </a>
              <a href="#" className="text-black hover:text-[var(--corporate-secondary)] transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z"/></svg>
              </a>
              <a href="#" className="text-black hover:text-[var(--corporate-secondary)] transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-6 relative pb-3 text-black">
              Quick Links
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-[var(--corporate-secondary)]"></span>
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-gray-700 hover:text-[var(--corporate-secondary)] transition-colors hover:pl-2 inline-block duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-700 hover:text-[var(--corporate-secondary)] transition-colors hover:pl-2 inline-block duration-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-700 hover:text-[var(--corporate-secondary)] transition-colors hover:pl-2 inline-block duration-300">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-700 hover:text-[var(--corporate-secondary)] transition-colors hover:pl-2 inline-block duration-300">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* You Might Recognize */}
          <div>
            <h3 className="text-xl font-semibold mb-6 relative pb-3 text-black">
              You Might Recognize
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-[var(--corporate-secondary)]"></span>
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="https://www.uwiai.org" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-[var(--corporate-secondary)] transition-colors hover:pl-2 inline-block duration-300">
                  UWIAI
                </a>
              </li>
              <li>
                <a href="https://www.specialistdoctors-international.org" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-[var(--corporate-secondary)] transition-colors hover:pl-2 inline-block duration-300">
                  SDI
                </a>
              </li>
              <li>
                <a href="http://wlaug.netlify.app/" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-[var(--corporate-secondary)] transition-colors hover:pl-2 inline-block duration-300">
                  Women's Lens Africa
                </a>
              </li>
              <li>
                <a href="https://winrise.org/" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-[var(--corporate-secondary)] transition-colors hover:pl-2 inline-block duration-300">
                  Winrise
                </a>
              </li>
              <li>
                <a href="https://www.k-safaris.com/" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-[var(--corporate-secondary)] transition-colors hover:pl-2 inline-block duration-300">
                  K-Safaris
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-xl font-semibold mb-6 relative pb-3 text-black">
              Newsletter
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-[var(--corporate-secondary)]"></span>
            </h3>
            <p className="text-gray-700 mb-4">
              Subscribe to our newsletter for the latest updates and offers.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <Input
                type="email"
                placeholder="Your Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-gray-100 border-gray-300 text-black placeholder:text-gray-500"
                required
              />
              <Button 
                type="submit"
                className="w-full bg-[var(--corporate-secondary)] hover:bg-[var(--corporate-secondary)]/90 text-black"
              >
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-6 pt-4 text-center text-gray-600">
          <p>&copy; 2025 Inzozi Partners. All Rights Reserved.</p>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </footer>
  )
}