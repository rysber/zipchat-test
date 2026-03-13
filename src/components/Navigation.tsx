import React, { useState, useEffect } from 'react'

const ZipchatLogo: React.FC = () => (
  <div className="flex items-center gap-2 cursor-pointer">
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="28" height="28" rx="8" fill="#111827" />
      <path
        d="M16.5 5L9 15h7.5L11.5 23l9-11H13L16.5 5z"
        fill="#FFD700"
        strokeLinejoin="round"
      />
    </svg>
    <span className="font-semibold text-[18px] tracking-[-0.5px] text-[#111827]">zipchat</span>
  </div>
)

const Navigation: React.FC = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = ['Solutions', 'Product', 'Channels', 'Resources', 'Pricing']

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4">
      <nav
        className={`w-full max-w-[1080px] backdrop-blur-md bg-white/64 border border-white/50 rounded-[28px] px-4 transition-shadow duration-300 ${
          scrolled ? 'shadow-lg shadow-black/5' : ''
        }`}
      >
        <div className="flex items-center justify-between h-[64px]">
          {/* Logo */}
          <ZipchatLogo />

          {/* Desktop Nav Links */}
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link}>
                <a
                  href="#"
                  className="px-4 py-2 text-[15px] font-medium text-[#374151] rounded-[20px] hover:bg-white/60 hover:text-[#111827] transition-all duration-150 cursor-pointer"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center gap-2">
            <a
              href="#"
              className="btn-secondary-sm"
            >
              Log in
            </a>
            <a
              href="#"
              className="btn-primary-sm"
            >
              Start free trial
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2 cursor-pointer"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span className={`block w-5 h-0.5 bg-[#111827] transition-all duration-200 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-5 h-0.5 bg-[#111827] transition-all duration-200 ${mobileOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-5 h-0.5 bg-[#111827] transition-all duration-200 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden pb-4 border-t border-white/50 pt-4">
            <ul className="flex flex-col gap-1 mb-4">
              {navLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="block px-4 py-2.5 text-[15px] font-medium text-[#374151] rounded-[16px] hover:bg-white/60 hover:text-[#111827] transition-all duration-150 cursor-pointer"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-2 px-2">
              <a href="#" className="btn-secondary-sm justify-center">Log in</a>
              <a href="#" className="btn-primary-sm justify-center">Start free trial</a>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

export default Navigation
