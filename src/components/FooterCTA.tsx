import React from 'react'

const MiniChatPreview: React.FC = () => (
  <div className="backdrop-blur-md bg-white/72 border border-white/60 rounded-[20px] shadow-xl shadow-black/8 overflow-hidden max-w-[300px] mx-auto">
    {/* Chat header */}
    <div className="flex items-center gap-2.5 px-4 py-3 border-b border-white/40">
      <div className="w-7 h-7 rounded-full bg-[#111827] flex items-center justify-center flex-shrink-0">
        <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
          <path d="M9.5 2L5 9h4.5L6.5 14l5.5-7H7.5L9.5 2z" fill="#FFD700" />
        </svg>
      </div>
      <div className="flex-1">
        <p className="text-[12px] font-semibold text-[#111827]">Zipchat AI</p>
        <div className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block"></span>
          <p className="text-[10px] text-[#6B7280]">Online</p>
        </div>
      </div>
    </div>

    {/* Messages */}
    <div className="px-3 py-3 flex flex-col gap-2.5">
      <div className="flex gap-2 items-end">
        <div className="w-6 h-6 rounded-full bg-[#111827] flex items-center justify-center flex-shrink-0">
          <svg width="10" height="10" viewBox="0 0 16 16" fill="none">
            <path d="M9.5 2L5 9h4.5L6.5 14l5.5-7H7.5L9.5 2z" fill="#FFD700" />
          </svg>
        </div>
        <div className="bg-white/80 border border-white/60 rounded-[12px] rounded-bl-[4px] px-3 py-2">
          <p className="text-[11px] text-[#111827]">
            👋 Hi! How can I help you today?
          </p>
        </div>
      </div>

      <div className="flex justify-end">
        <div className="bg-[#111827] rounded-[12px] rounded-br-[4px] px-3 py-2 max-w-[180px]">
          <p className="text-[11px] text-white">
            What's your return policy?
          </p>
        </div>
      </div>

      <div className="flex gap-2 items-end">
        <div className="w-6 h-6 rounded-full bg-[#111827] flex items-center justify-center flex-shrink-0">
          <svg width="10" height="10" viewBox="0 0 16 16" fill="none">
            <path d="M9.5 2L5 9h4.5L6.5 14l5.5-7H7.5L9.5 2z" fill="#FFD700" />
          </svg>
        </div>
        <div className="bg-white/80 border border-white/60 rounded-[12px] rounded-bl-[4px] px-3 py-2 max-w-[200px]">
          <p className="text-[11px] text-[#111827]">
            We offer 30-day returns on all orders! 🎉
          </p>
        </div>
      </div>
    </div>
  </div>
)

const FooterCTA: React.FC = () => {
  return (
    <section
      className="py-[80px] px-4 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #f3efe9 0%, #d7e6ff 40%, #b6e8ff 100%)',
      }}
    >
      <div className="max-w-[1080px] mx-auto flex flex-col items-center text-center">
        {/* Chat preview */}
        <div className="mb-8">
          <MiniChatPreview />
        </div>

        {/* Badge */}
        <div className="inline-flex items-center gap-2 backdrop-blur-sm bg-white/60 border border-white/60 rounded-full px-4 py-2 mb-6">
          <div className="flex">
            {[1,2,3,4,5].map((s) => (
              <svg key={s} width="11" height="11" viewBox="0 0 12 12" fill="#F59E0B">
                <path d="M6 1l1.4 3 3.1.4-2.3 2.2.6 3.1L6 8.1 3.2 9.7l.6-3.1L1.5 4.4l3.1-.4L6 1z" />
              </svg>
            ))}
          </div>
          <span className="text-[13px] font-medium text-[#374151]">
            Top-Rated AI Chat for Ecommerce · 4.9 on Shopify
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-h2 text-[#111827] mb-4 max-w-[480px]">
          Try Zipchat for free
        </h2>

        <p className="text-body-lg text-[#4B5563] mb-8 max-w-[400px]">
          Join 2,000+ eCommerce brands using Zipchat to convert visitors into customers.
        </p>

        {/* CTA */}
        <a href="#" className="btn-primary">
          Start free trial
        </a>

        <p className="text-small text-[#6B7280] mt-4">
          7-Day trial + 30-Day money back guarantee. No credit card required.
        </p>
      </div>
    </section>
  )
}

export default FooterCTA
