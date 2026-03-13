import React from 'react'

const LinkedInIcon: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
    <path d="M15.5 1h-13A1.5 1.5 0 001 2.5v13A1.5 1.5 0 002.5 17h13a1.5 1.5 0 001.5-1.5v-13A1.5 1.5 0 0015.5 1zM6 14H4V7h2v7zM5 6a1 1 0 110-2 1 1 0 010 2zm9 8h-2v-3.5c0-1-.4-1.5-1.2-1.5-.9 0-1.3.6-1.3 1.5V14H7.5V7H9.5v1c.3-.5 1-1 2-1 1.7 0 2.5 1.1 2.5 3V14z" />
  </svg>
)

const TwitterIcon: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
    <path d="M14.1 1.5h2.5l-5.5 6.3L17.5 16.5h-5l-3.9-5.1-4.5 5.1H1.6l5.9-6.7L1 1.5h5.2l3.6 4.7 4.3-4.7zM13.2 15h1.4L5 2.8H3.5L13.2 15z" />
  </svg>
)

const YouTubeIcon: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
    <path d="M16.5 4.8s-.2-1.4-.8-2c-.7-.8-1.6-.8-2-.8C11.2 2 9 2 9 2S6.8 2 4.3 2c-.4.1-1.3.1-2 .9-.6.5-.8 2-.8 2S1.3 6.4 1.3 8v1.5c0 1.6.2 3.2.2 3.2s.2 1.4.8 2c.7.8 1.7.7 2.2.8C5.8 15.6 9 15.6 9 15.6s2.3 0 4.7-.1c.4-.1 1.3-.1 2-.9.6-.5.8-2 .8-2s.2-1.6.2-3.2V8c0-1.6-.2-3.2-.2-3.2zM7.3 11.3V6.1l5.4 2.6-5.4 2.6z" />
  </svg>
)

const InstagramSocialIcon: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
    <path d="M9 1.6c2.4 0 2.7 0 3.6.1 2.3.1 3.4 1.2 3.5 3.5.1.9.1 1.2.1 3.6 0 2.4 0 2.7-.1 3.6-.1 2.3-1.2 3.4-3.5 3.5-.9.1-1.2.1-3.6.1-2.4 0-2.7 0-3.6-.1C3.1 15.8 2 14.7 1.9 12.4 1.8 11.5 1.8 11.2 1.8 8.8c0-2.4 0-2.7.1-3.6C2 2.9 3.1 1.8 5.4 1.7c.9-.1 1.2-.1 3.6-.1zM9 0C6.6 0 6.2 0 5.3.1 2.3.2.2 2.3.1 5.3.0 6.2 0 6.6 0 9c0 2.4 0 2.8.1 3.7.1 3 2.2 5.1 5.2 5.2.9.1 1.3.1 3.7.1s2.8 0 3.7-.1c3-.1 5.1-2.2 5.2-5.2.1-.9.1-1.3.1-3.7 0-2.4 0-2.8-.1-3.7C17.8 2.3 15.7.2 12.7.1 11.8 0 11.4 0 9 0zm0 4.4a4.6 4.6 0 100 9.2 4.6 4.6 0 000-9.2zM9 12a3 3 0 110-6 3 3 0 010 6zm4.8-8.9a1.1 1.1 0 100 2.2 1.1 1.1 0 000-2.2z" />
  </svg>
)

const TikTokIcon: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
    <path d="M15 4.5c-1.4-.2-2.5-1-3-2.2V2h-2.8v9.8c0 .9-.7 1.7-1.7 1.7s-1.7-.8-1.7-1.7.8-1.7 1.7-1.7c.2 0 .3 0 .5.1V7.3c-.2 0-.3 0-.5 0-2.5 0-4.5 2-4.5 4.5s2 4.5 4.5 4.5 4.5-2 4.5-4.5V7.1c.9.6 2 1 3 1V5.3c-.1 0-.1-.2-.1-.8h.1z" />
  </svg>
)

interface FooterColumnProps {
  title: string
  links: string[]
}

const FooterColumn: React.FC<FooterColumnProps> = ({ title, links }) => (
  <div>
    <h4 className="text-[13px] font-semibold text-[#111827] mb-4 tracking-wide">{title}</h4>
    <ul className="flex flex-col gap-2.5">
      {links.map((link, i) => (
        <li key={i}>
          <a
            href="#"
            className="text-[13px] text-[#6B7280] hover:text-[#111827] transition-colors duration-150 cursor-pointer"
          >
            {link}
          </a>
        </li>
      ))}
    </ul>
  </div>
)

const Footer: React.FC = () => {
  const columns: FooterColumnProps[] = [
    {
      title: 'Product',
      links: [
        'Shopify App',
        'Features',
        'Success stories',
        'Pricing',
        'Simulation',
        'ROI calculator',
        'Documentation',
      ],
    },
    {
      title: 'Solutions',
      links: [
        'Shopify App',
        'Features',
        'Success stories',
        'Pricing',
        'Simulation',
        'ROI calculator',
        'Documentation',
      ],
    },
    {
      title: 'Use cases',
      links: [
        'Convert store visitors',
        'Automate support',
        'Actionable insights',
        'Zipchat AI vs Rep AI',
        'Zipchat AI vs SmartBot',
        'Zipchat AI vs Tidio AI',
        'Zipchat AI vs Chatty AI',
        'Zipchat AI vs Manifest AI',
        'Zipchat AI vs Wizybot',
      ],
    },
    {
      title: 'Resources',
      links: [
        'Blog',
        'WhatsApp Link Generator',
        'Events',
        'Ecommerce Glossary',
        'Mentions',
        'Changelog',
        'FAQ',
      ],
    },
    {
      title: 'Partners',
      links: ['Tech & Agency', 'Affiliate program', 'Become a partner'],
    },
  ]

  return (
    <footer className="bg-[#F9FAFB] pt-16 pb-8 px-4">
      <div className="max-w-[1080px] mx-auto">
        {/* Top: Glassmorphism card */}
        <div className="backdrop-blur-md bg-white/64 border border-white/60 rounded-[28px] p-8 mb-12 shadow-sm">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {/* Logo + tagline + social - takes 2 cols on larger screens */}
            <div className="col-span-2 md:col-span-3 lg:col-span-2 lg:pr-8">
              {/* Logo */}
              <div className="flex items-center gap-2 mb-3 cursor-pointer">
                <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
                  <rect width="28" height="28" rx="8" fill="#111827" />
                  <path d="M16.5 5L9 15h7.5L11.5 23l9-11H13L16.5 5z" fill="#FFD700" />
                </svg>
                <span className="font-semibold text-[17px] tracking-[-0.5px] text-[#111827]">zipchat</span>
              </div>

              <p className="text-[13px] text-[#6B7280] mb-6 max-w-[220px] leading-relaxed">
                AI-powered sales & support for eCommerce. Convert faster, support better, grow more.
              </p>

              {/* Legal links */}
              <div className="flex flex-wrap gap-x-4 gap-y-1.5 mb-6">
                {['Privacy policy', 'Terms & conditions', 'Disclaimer'].map((link, i) => (
                  <a key={i} href="#" className="text-[12px] text-[#9CA3AF] hover:text-[#374151] transition-colors cursor-pointer">
                    {link}
                  </a>
                ))}
              </div>

              {/* App Store badge placeholder */}
              <div className="flex flex-wrap gap-2 mb-6">
                <a href="#" className="inline-flex items-center gap-2 bg-[#111827] text-white rounded-[10px] px-3 py-2 hover:bg-[#1f2937] transition-colors cursor-pointer">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="white">
                    <path d="M11.7 8.4c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.8-3.5.8-.7 0-1.8-.8-3-.8C2.2 3.1.6 4.3 0 6.1 0 6.1-1 9.6.7 12.5c.8 1.2 1.9 2.5 3.3 2.5 1.3 0 1.8-.8 3.4-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.2-2.5.5-.7.7-1.4.7-1.5-.1 0-2-.8-2-3.1zm-2.1-5.7c.7-.8 1.1-2 1-3.1-1 0-2.1.6-2.8 1.4-.6.7-1.1 1.9-.9 3 1.1.1 2.1-.5 2.7-1.3z" />
                  </svg>
                  <div className="text-left">
                    <p className="text-[8px] opacity-70 leading-tight">Download on the</p>
                    <p className="text-[11px] font-semibold leading-tight">App Store</p>
                  </div>
                </a>
              </div>

              {/* Ask AI */}
              <a href="#" className="inline-flex items-center gap-2 text-[12px] font-medium text-[#374151] bg-white/60 border border-white/60 rounded-full px-3 py-1.5 hover:bg-white transition-colors cursor-pointer mb-6">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <circle cx="6" cy="6" r="5" stroke="#111827" strokeWidth="1.2" />
                  <path d="M4 5c0-1.1.9-2 2-2s2 .9 2 2c0 .8-.5 1.5-1.2 1.8L6.5 7.5" stroke="#111827" strokeWidth="1.2" strokeLinecap="round" />
                  <circle cx="6.5" cy="9" r=".6" fill="#111827" />
                </svg>
                Ask AI for a summary of Zipchat
              </a>

              {/* Social icons */}
              <div className="flex gap-2.5">
                {[
                  { icon: <LinkedInIcon />, label: 'LinkedIn' },
                  { icon: <TwitterIcon />, label: 'X / Twitter' },
                  { icon: <YouTubeIcon />, label: 'YouTube' },
                  { icon: <InstagramSocialIcon />, label: 'Instagram' },
                  { icon: <TikTokIcon />, label: 'TikTok' },
                ].map((social, i) => (
                  <a
                    key={i}
                    href="#"
                    aria-label={social.label}
                    className="w-8 h-8 rounded-full bg-white/60 border border-white/60 flex items-center justify-center text-[#6B7280] hover:text-[#111827] hover:bg-white transition-all duration-150 cursor-pointer"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Footer columns */}
            {columns.slice(0, 3).map((col, i) => (
              <FooterColumn key={i} title={col.title} links={col.links} />
            ))}
          </div>

          {/* Second row for remaining columns */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mt-8 pt-8 border-t border-white/40">
            <div className="col-span-2 md:col-span-3 lg:col-span-2 hidden lg:block" />
            {columns.slice(3).map((col, i) => (
              <FooterColumn key={i} title={col.title} links={col.links} />
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[12px] text-[#9CA3AF]">
            Copyright © Zipchat Inc 2025
          </p>
          <p className="text-[12px] text-[#9CA3AF]">
            Made with ❤️ for eCommerce
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
