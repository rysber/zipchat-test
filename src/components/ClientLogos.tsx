import React from 'react'

interface LogoItemProps {
  name: string
  subtitle?: string
}

const LogoItem: React.FC<LogoItemProps> = ({ name, subtitle }) => (
  <div className="flex-shrink-0 flex flex-col items-center justify-center px-8 py-3 min-w-[160px]">
    <span className="text-[15px] font-semibold text-[#374151] tracking-wider uppercase opacity-70">
      {name}
    </span>
    {subtitle && (
      <span className="text-[10px] text-[#9CA3AF] tracking-widest uppercase mt-0.5">{subtitle}</span>
    )}
  </div>
)

const logos = [
  { name: 'POLICE', subtitle: 'eyewear' },
  { name: 'Le Petit Lunetier' },
  { name: 'TROPICFEEL' },
  { name: 'BURGER MOTORSPORTS' },
  { name: 'Loop', subtitle: 'Earplugs' },
  { name: 'EKSTER' },
  { name: 'POLICE', subtitle: 'eyewear' },
  { name: 'Le Petit Lunetier' },
  { name: 'TROPICFEEL' },
  { name: 'BURGER MOTORSPORTS' },
  { name: 'Loop', subtitle: 'Earplugs' },
  { name: 'EKSTER' },
]

const ClientLogos: React.FC = () => {
  return (
    <section className="bg-[#f3efe9] py-12 overflow-hidden">
      <div className="max-w-[1080px] mx-auto px-4 mb-8">
        <p className="text-center text-[14px] font-medium text-[#9CA3AF] tracking-wide">
          Helping stores answer faster, sell more, and support better
        </p>
      </div>

      {/* Divider */}
      <div className="border-t border-[#e5e0d8] mb-8" />

      {/* Marquee */}
      <div className="relative overflow-hidden">
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#f3efe9] to-transparent z-10 pointer-events-none" />
        {/* Right fade */}
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#f3efe9] to-transparent z-10 pointer-events-none" />

        <div className="flex animate-marquee">
          {/* First set */}
          {logos.map((logo, i) => (
            <LogoItem key={`a-${i}`} name={logo.name} subtitle={logo.subtitle} />
          ))}
          {/* Duplicate for seamless loop */}
          {logos.map((logo, i) => (
            <LogoItem key={`b-${i}`} name={logo.name} subtitle={logo.subtitle} />
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-[#e5e0d8] mt-8" />
    </section>
  )
}

export default ClientLogos
