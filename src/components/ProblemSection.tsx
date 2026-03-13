import React from 'react'

const painPoints = [
  'Support replies take hours',
  'Product questions pile up during peak traffic',
  'Carts are abandoned while customers wait',
  'Teams can\'t scale 24/7',
  'Chatbots fail on real questions',
]

const XIcon: React.FC = () => (
  <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5">
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
      <path d="M2 2l6 6M8 2l-6 6" stroke="#ef4444" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  </div>
)

const ProblemSection: React.FC = () => {
  return (
    <section className="bg-white py-[80px] px-4">
      <div className="max-w-[1080px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <div>
            <h2 className="text-h2 text-[#111827] mb-4">
              Every unanswered question is a lost sale
            </h2>
            <p className="text-body-lg text-[#4B5563] mb-8">
              Customers won't wait. And they won't come back.
            </p>

            <ul className="flex flex-col gap-4 mb-8">
              {painPoints.map((point, i) => (
                <li key={i} className="flex items-start gap-3">
                  <XIcon />
                  <span className="text-body text-[#374151]">{point}</span>
                </li>
              ))}
            </ul>

            <div className="border-l-4 border-[#111827] pl-4">
              <p className="text-title text-[#111827]">
                "The problem isn't your team. It's the tools they're forced to use."
              </p>
            </div>
          </div>

          {/* Right: Visual card */}
          <div className="relative">
            {/* Gradient background blob */}
            <div
              className="absolute inset-0 rounded-[28px] opacity-40"
              style={{
                background: 'radial-gradient(ellipse at 60% 40%, #b6e8ff 0%, #d7e6ff 50%, #f3efe9 100%)',
              }}
            />

            <div className="relative backdrop-blur-sm bg-white/60 border border-white/60 rounded-[28px] p-8 shadow-xl shadow-black/5">
              {/* Metrics */}
              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between p-4 bg-white/80 rounded-[16px] border border-white/60">
                  <div>
                    <p className="text-[12px] text-[#9CA3AF] mb-1">Avg. response time</p>
                    <p className="text-[28px] font-semibold text-[#111827]">6h 34m</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <circle cx="10" cy="10" r="8" stroke="#ef4444" strokeWidth="1.5" />
                      <path d="M10 6v5l3 3" stroke="#ef4444" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-white/80 rounded-[16px] border border-white/60">
                  <div>
                    <p className="text-[12px] text-[#9CA3AF] mb-1">Unanswered tickets</p>
                    <p className="text-[28px] font-semibold text-[#111827]">247</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M10 3L3 17h14L10 3z" stroke="#f97316" strokeWidth="1.5" strokeLinejoin="round" />
                      <path d="M10 10v3M10 15v.5" stroke="#f97316" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-white/80 rounded-[16px] border border-white/60">
                  <div>
                    <p className="text-[12px] text-[#9CA3AF] mb-1">Lost revenue (this week)</p>
                    <p className="text-[28px] font-semibold text-[#111827]">$4,820</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M4 14l4-4 3 3 5-7" stroke="#ef4444" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>

                <div className="text-center pt-2">
                  <p className="text-[12px] text-[#9CA3AF]">
                    Average eCommerce store without AI support
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProblemSection
