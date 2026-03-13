import React from 'react'

interface FeatureCardProps {
  icon: React.ReactNode
  title: string
  description: string
}

const BoltIcon: React.FC = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M11 2L4 11h7l-2 7 9-10h-7l2-6z" fill="#111827" />
  </svg>
)

const CursorIcon: React.FC = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M4 3l13 7-7 2-2 7L4 3z" stroke="#111827" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
)

const CartIcon: React.FC = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M2 2h2l2.5 9h9l2-6H6" stroke="#111827" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="8" cy="16" r="1.5" fill="#111827" />
    <circle cx="15" cy="16" r="1.5" fill="#111827" />
  </svg>
)

const GlobeIcon: React.FC = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <circle cx="10" cy="10" r="8" stroke="#111827" strokeWidth="1.5" />
    <ellipse cx="10" cy="10" rx="4" ry="8" stroke="#111827" strokeWidth="1.5" />
    <path d="M2 10h16" stroke="#111827" strokeWidth="1.5" />
  </svg>
)

const ShopifyIcon: React.FC = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path
      d="M14.5 4.5c-.1 0-1.9-.1-1.9-.1s-1.2-1.3-1.4-1.4c-.2-.2-.5-.1-.6-.1L10 3.1c-.5-1.4-1.3-2.6-2.8-2.6-.1 0-.2 0-.3.1C6.6.2 6.3 0 5.9 0 3.1 0 1.8 3.4 1.3 5.1l-2 .6c-.6.2-.6.2-.7.8L0 18l11 2 6-1.5L14.5 4.5zm-4.2-.3l-1.5.5c0-.6-.1-1.5-.4-2.2.9.2 1.5 1.2 1.9 1.7zm-2.6.8L5.8 6.1c.4-1.4 1.2-2.1 1.9-2.3.3.6.5 1.5.5 2.2l-.5.2zM5.8 3.5c.1 0 .3.1.4.1-.7.3-1.5 1.2-1.8 2.8l-1.4.4c.4-1.4 1.2-3.3 2.8-3.3z"
      fill="#111827"
      opacity="0.7"
    />
  </svg>
)

const ChartIcon: React.FC = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M3 17V7l4-4v14M11 17V10l4-4v11" stroke="#111827" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M3 17h14" stroke="#111827" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => (
  <div className="bg-[#F9FAFB] border border-[#F3F4F6] rounded-[24px] p-6 hover:border-[#E5E7EB] hover:shadow-md transition-all duration-200">
    <div className="w-10 h-10 rounded-[12px] bg-white border border-[#F3F4F6] flex items-center justify-center mb-4 shadow-sm">
      {icon}
    </div>
    <h3 className="text-title text-[#111827] mb-2">{title}</h3>
    <p className="text-small text-[#4B5563]">{description}</p>
  </div>
)

const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: <BoltIcon />,
      title: 'Instant AI Answers',
      description: 'Knows your products, policies, and FAQs. Zero training time.',
    },
    {
      icon: <CursorIcon />,
      title: 'Proactive Engagement',
      description: 'Greet visitors, answer before they ask, guide them to purchase.',
    },
    {
      icon: <CartIcon />,
      title: 'Cart Recovery',
      description: 'Catch abandoning customers in real-time with personalized messages.',
    },
    {
      icon: <GlobeIcon />,
      title: 'Multilingual Support',
      description: 'Serve customers in 95+ languages automatically.',
    },
    {
      icon: <ShopifyIcon />,
      title: 'Shopify Native',
      description: 'Deep integration with your store, orders, and products.',
    },
    {
      icon: <ChartIcon />,
      title: 'Actionable Insights',
      description: 'Track what customers ask, find gaps, improve your store.',
    },
  ]

  return (
    <section className="bg-white py-[80px] px-4">
      <div className="max-w-[1080px] mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-h2 text-[#111827] mb-4">
            Everything your store needs to convert and retain
          </h2>
          <p className="text-body-lg text-[#4B5563] max-w-[480px] mx-auto">
            One platform, all channels, zero complexity.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => (
            <FeatureCard
              key={i}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection
