import React from 'react'

interface TestimonialCardProps {
  company: string
  initials: string
  bgColor: string
  quote: string
  rating: number
}

const StarIcon: React.FC<{ filled?: boolean }> = ({ filled = true }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill={filled ? '#F59E0B' : '#E5E7EB'}>
    <path d="M8 1l1.8 3.8 4.2.6-3.1 3 .7 4.2L8 10.5 4.4 12.6l.7-4.2L2 5.4l4.2-.6L8 1z" />
  </svg>
)

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  company,
  initials,
  bgColor,
  quote,
  rating,
}) => (
  <div className="backdrop-blur-md bg-white/72 border border-white/60 rounded-[24px] p-7 flex flex-col gap-5 hover:shadow-xl hover:shadow-black/5 transition-all duration-200 hover:-translate-y-0.5">
    {/* Stars */}
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <StarIcon key={i} filled={i < rating} />
      ))}
    </div>

    {/* Quote */}
    <blockquote className="text-body text-[#374151] leading-relaxed flex-1">
      &ldquo;{quote}&rdquo;
    </blockquote>

    {/* Attribution */}
    <div className="flex items-center gap-3">
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center text-white text-[13px] font-semibold flex-shrink-0"
        style={{ background: bgColor }}
      >
        {initials}
      </div>
      <div>
        <p className="text-[14px] font-semibold text-[#111827]">{company}</p>
        <p className="text-[12px] text-[#6B7280]">Verified Shopify merchant</p>
      </div>
    </div>
  </div>
)

const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      company: 'Burger Motorsports',
      initials: 'BM',
      bgColor: 'linear-gradient(135deg, #ef4444, #b91c1c)',
      quote:
        'Installs easy and has greatly reduced staffing needs for basic customer sales and service. Their support is also very responsive to any suggestions you may have.',
      rating: 5,
    },
    {
      company: 'Le Petit Lunetier',
      initials: 'LP',
      bgColor: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
      quote:
        'Zipchat has transformed how we handle customer inquiries. Our response time went from hours to seconds, and our conversion rate increased by 23%.',
      rating: 5,
    },
    {
      company: 'Tropicfeel',
      initials: 'TF',
      bgColor: 'linear-gradient(135deg, #10b981, #047857)',
      quote:
        'The ROI is incredible. We recovered $47K in abandoned carts in just the first month. This tool pays for itself many times over.',
      rating: 5,
    },
  ]

  return (
    <section className="bg-white py-[80px] px-4">
      <div className="max-w-[1080px] mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-h2 text-[#111827] mb-4">
            Trusted by 2,000+ eCommerce brands
          </h2>
          <p className="text-body-lg text-[#4B5563]">
            See what store owners say about Zipchat
          </p>
        </div>

        {/* Stats row */}
        <div className="flex flex-wrap justify-center gap-8 mb-12">
          {[
            { value: '2,000+', label: 'Stores powered' },
            { value: '4.9★', label: 'Shopify rating' },
            { value: '95+', label: 'Languages supported' },
            { value: '$10M+', label: 'Revenue recovered' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <p className="text-[32px] font-semibold text-[#111827] leading-none mb-1">{stat.value}</p>
              <p className="text-[13px] text-[#6B7280]">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Testimonial cards */}
        <div className="grid md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <TestimonialCard key={i} {...t} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection
