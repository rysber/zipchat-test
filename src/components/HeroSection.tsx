import React from 'react'

const ChatPreview: React.FC = () => (
  <div className="relative mx-auto max-w-[420px] w-full">
    {/* Main chat card */}
    <div className="backdrop-blur-md bg-white/72 border border-white/60 rounded-[24px] shadow-xl shadow-black/8 overflow-hidden">
      {/* Chat header */}
      <div className="flex items-center gap-3 px-5 py-4 border-b border-white/40">
        <div className="w-9 h-9 rounded-full bg-[#111827] flex items-center justify-center flex-shrink-0">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M9.5 2L5 9h4.5L6.5 14l5.5-7H7.5L9.5 2z" fill="#FFD700" />
          </svg>
        </div>
        <div>
          <p className="text-[13px] font-semibold text-[#111827]">Zipchat AI</p>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block"></span>
            <p className="text-[11px] text-[#6B7280]">Online — replies instantly</p>
          </div>
        </div>
      </div>

      {/* Chat messages */}
      <div className="px-4 py-4 flex flex-col gap-3">
        {/* Bot message */}
        <div className="flex gap-2.5 items-end">
          <div className="w-7 h-7 rounded-full bg-[#111827] flex items-center justify-center flex-shrink-0">
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
              <path d="M9.5 2L5 9h4.5L6.5 14l5.5-7H7.5L9.5 2z" fill="#FFD700" />
            </svg>
          </div>
          <div className="bg-white/80 border border-white/60 rounded-[16px] rounded-bl-[4px] px-4 py-3 max-w-[240px]">
            <p className="text-[13px] text-[#111827] leading-relaxed">
              Hi! 👋 Looking for something specific? I can help you find the perfect product.
            </p>
          </div>
        </div>

        {/* User message */}
        <div className="flex justify-end">
          <div className="bg-[#111827] rounded-[16px] rounded-br-[4px] px-4 py-3 max-w-[200px]">
            <p className="text-[13px] text-white leading-relaxed">
              Do you have wireless earbuds under $50?
            </p>
          </div>
        </div>

        {/* Bot reply */}
        <div className="flex gap-2.5 items-end">
          <div className="w-7 h-7 rounded-full bg-[#111827] flex items-center justify-center flex-shrink-0">
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
              <path d="M9.5 2L5 9h4.5L6.5 14l5.5-7H7.5L9.5 2z" fill="#FFD700" />
            </svg>
          </div>
          <div className="bg-white/80 border border-white/60 rounded-[16px] rounded-bl-[4px] px-4 py-3 max-w-[260px]">
            <p className="text-[13px] text-[#111827] leading-relaxed">
              Yes! The <span className="font-semibold">Loop Go</span> earbuds are $45 and have 24hr battery. Want me to add them to your cart? 🛒
            </p>
          </div>
        </div>

        {/* Quick reply buttons */}
        <div className="flex gap-2 flex-wrap ml-9">
          <button className="text-[12px] font-medium text-[#111827] bg-white/80 border border-white/60 rounded-full px-3 py-1.5 hover:bg-white transition-colors cursor-pointer">
            Yes, add to cart!
          </button>
          <button className="text-[12px] font-medium text-[#111827] bg-white/80 border border-white/60 rounded-full px-3 py-1.5 hover:bg-white transition-colors cursor-pointer">
            Show me more
          </button>
        </div>
      </div>

      {/* Input area */}
      <div className="px-4 pb-4">
        <div className="flex items-center gap-2 bg-white/60 border border-white/60 rounded-full px-4 py-2.5">
          <input
            type="text"
            placeholder="Ask anything..."
            className="flex-1 bg-transparent text-[13px] text-[#111827] placeholder-[#9CA3AF] outline-none"
            readOnly
          />
          <button className="w-7 h-7 rounded-full bg-[#111827] flex items-center justify-center flex-shrink-0 cursor-pointer hover:bg-[#1f2937] transition-colors">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2 6h8M7 3l3 3-3 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    {/* Decorative floating cards */}
    <div className="absolute -right-8 top-8 hidden lg:block">
      <div className="backdrop-blur-sm bg-white/60 border border-white/50 rounded-[16px] px-4 py-3 shadow-lg">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7l4 4 6-7" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <p className="text-[11px] font-semibold text-[#111827]">Cart Recovered</p>
            <p className="text-[10px] text-[#6B7280]">+$127 revenue</p>
          </div>
        </div>
      </div>
    </div>

    <div className="absolute -left-8 bottom-12 hidden lg:block">
      <div className="backdrop-blur-sm bg-white/60 border border-white/50 rounded-[16px] px-4 py-3 shadow-lg">
        <div className="flex items-center gap-2">
          <div className="flex">
            {[1,2,3,4,5].map((s) => (
              <svg key={s} width="10" height="10" viewBox="0 0 10 10" fill="#F59E0B">
                <path d="M5 1l1.2 2.5L9 4l-2 1.9.5 2.6L5 7.3 2.5 8.5 3 5.9 1 4l2.8-.5L5 1z" />
              </svg>
            ))}
          </div>
          <p className="text-[11px] font-semibold text-[#111827]">4.9 on Shopify</p>
        </div>
      </div>
    </div>
  </div>
)

const HeroSection: React.FC = () => {
  return (
    <section className="hero-gradient min-h-screen flex flex-col items-center pt-[96px] pb-16 px-4 overflow-hidden">
      {/* Chat Preview */}
      <div className="w-full max-w-[1080px] flex justify-center mb-10 mt-6">
        <ChatPreview />
      </div>

      {/* Content */}
      <div className="w-full max-w-[792px] flex flex-col items-center text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 backdrop-blur-sm bg-white/60 border border-white/60 rounded-full px-4 py-2 mb-6">
          <div className="flex">
            {[1,2,3,4,5].map((s) => (
              <svg key={s} width="12" height="12" viewBox="0 0 12 12" fill="#F59E0B">
                <path d="M6 1l1.4 3 3.1.4-2.3 2.2.6 3.1L6 8.1 3.2 9.7l.6-3.1L1.5 4.4l3.1-.4L6 1z" />
              </svg>
            ))}
          </div>
          <span className="text-[13px] font-medium text-[#374151]">
            Top-Rated AI Chat for Ecommerce · 4.9 on Shopify
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-hero text-[#111827] mb-5 max-w-[680px]">
          Turn conversations into revenue{' '}
          <span className="italic">— automatically</span>
        </h1>

        {/* Subtext */}
        <p className="text-body-lg text-[#4B5563] mb-8 max-w-[560px]">
          Zipchat is an AI sales &amp; support agent for eCommerce that answers questions,
          recovers carts, and closes sales — right out of the box.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center gap-3 mb-5">
          <a href="#" className="btn-primary">
            Start free trial
          </a>
          <a href="#" className="btn-secondary">
            Book a demo
          </a>
        </div>

        {/* Trust line */}
        <p className="text-small text-[#6B7280]">
          7-Day trial + 30-Day money back guarantee.
        </p>
      </div>
    </section>
  )
}

export default HeroSection
