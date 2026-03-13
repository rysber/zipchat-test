import React from 'react'

interface PricingFeature {
  text: string
}

interface PricingCardProps {
  name: string
  price: string
  period?: string
  priceNote?: string
  badge?: string
  features: PricingFeature[]
  cta: string
  ctaVariant: 'primary' | 'secondary' | 'outline'
  highlighted?: boolean
}

const CheckIcon: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="flex-shrink-0 mt-0.5">
    <circle cx="8" cy="8" r="7" fill="#111827" opacity="0.08" />
    <path d="M4.5 8l2.5 2.5 4-5" stroke="#111827" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const CheckIconWhite: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="flex-shrink-0 mt-0.5">
    <circle cx="8" cy="8" r="7" fill="white" opacity="0.15" />
    <path d="M4.5 8l2.5 2.5 4-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const PricingCard: React.FC<PricingCardProps> = ({
  name,
  price,
  period,
  priceNote,
  badge,
  features,
  cta,
  ctaVariant,
  highlighted,
}) => {
  const isHighlighted = highlighted

  return (
    <div
      className={`relative rounded-[28px] p-7 flex flex-col gap-6 transition-all duration-200 ${
        isHighlighted
          ? 'bg-[#111827] text-white border-2 border-[#111827] shadow-2xl shadow-black/20 scale-[1.02]'
          : 'bg-white border border-[#E5E7EB] hover:border-[#D1D5DB] hover:shadow-lg'
      }`}
    >
      {badge && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
          <span className="inline-flex items-center gap-1.5 bg-white border border-[#E5E7EB] text-[#111827] text-[12px] font-semibold px-4 py-1.5 rounded-full shadow-md">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="#F59E0B">
              <path d="M6 1l1.4 3 3.1.4-2.3 2.2.6 3.1L6 8.1 3.2 9.7l.6-3.1L1.5 4.4l3.1-.4L6 1z" />
            </svg>
            {badge}
          </span>
        </div>
      )}

      {/* Name */}
      <div>
        <p className={`text-[13px] font-semibold uppercase tracking-wider mb-3 ${isHighlighted ? 'text-white/60' : 'text-[#9CA3AF]'}`}>
          {name}
        </p>

        {/* Price */}
        <div className="flex items-baseline gap-1">
          <span className={`text-[44px] font-semibold leading-none ${isHighlighted ? 'text-white' : 'text-[#111827]'}`}>
            {price}
          </span>
          {period && (
            <span className={`text-[15px] ${isHighlighted ? 'text-white/60' : 'text-[#9CA3AF]'}`}>{period}</span>
          )}
        </div>
        {priceNote && (
          <p className={`text-[13px] mt-1 ${isHighlighted ? 'text-white/50' : 'text-[#9CA3AF]'}`}>{priceNote}</p>
        )}
      </div>

      {/* Divider */}
      <div className={`h-px ${isHighlighted ? 'bg-white/10' : 'bg-[#F3F4F6]'}`} />

      {/* Features */}
      <ul className="flex flex-col gap-3 flex-1">
        {features.map((feature, i) => (
          <li key={i} className="flex items-start gap-2.5">
            {isHighlighted ? <CheckIconWhite /> : <CheckIcon />}
            <span className={`text-[14px] ${isHighlighted ? 'text-white/80' : 'text-[#374151]'}`}>
              {feature.text}
            </span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <a
        href="#"
        className={`inline-flex items-center justify-center rounded-[32px] h-[48px] px-6 font-medium text-[15px] cursor-pointer transition-all duration-200 ${
          ctaVariant === 'primary'
            ? 'bg-[#111827] text-white hover:bg-[#1f2937]'
            : ctaVariant === 'secondary'
            ? 'bg-white text-[#111827] hover:bg-gray-50 border border-[#E5E7EB]'
            : 'bg-white/10 text-white border border-white/20 hover:bg-white/20'
        }`}
      >
        {cta}
      </a>
    </div>
  )
}

const PricingSection: React.FC = () => {
  const plans: PricingCardProps[] = [
    {
      name: 'Starter',
      price: '$49',
      period: '/mo',
      features: [
        { text: 'Up to 100 AI conversations/day' },
        { text: 'Website chat bubble' },
        { text: 'Basic analytics' },
        { text: 'Email support' },
        { text: '7-day free trial' },
      ],
      cta: 'Start free trial',
      ctaVariant: 'secondary',
    },
    {
      name: 'Growth',
      price: '$149',
      period: '/mo',
      badge: 'Most Popular',
      features: [
        { text: 'Unlimited AI conversations' },
        { text: 'All channels (Web + WhatsApp + Email)' },
        { text: 'Advanced analytics & insights' },
        { text: 'Cart recovery' },
        { text: 'Priority support' },
        { text: '7-day free trial' },
      ],
      cta: 'Start free trial',
      ctaVariant: 'outline',
      highlighted: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      priceNote: 'Contact us for pricing',
      features: [
        { text: 'Everything in Growth' },
        { text: 'Custom AI training' },
        { text: 'Dedicated account manager' },
        { text: 'SLA guarantee' },
        { text: 'White-label option' },
      ],
      cta: 'Contact sales',
      ctaVariant: 'secondary',
    },
  ]

  return (
    <section className="bg-[#F9FAFB] py-[80px] px-4">
      <div className="max-w-[1080px] mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-h2 text-[#111827] mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-body-lg text-[#4B5563]">
            Start free, scale as you grow. No hidden fees.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-3 gap-5 items-center">
          {plans.map((plan, i) => (
            <PricingCard key={i} {...plan} />
          ))}
        </div>

        {/* Note */}
        <p className="text-center text-[13px] text-[#9CA3AF] mt-8">
          All plans include a 7-day free trial and 30-day money-back guarantee
        </p>
      </div>
    </section>
  )
}

export default PricingSection
