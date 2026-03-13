import React from 'react'

interface StepProps {
  number: string
  title: string
  description: string
  isLast?: boolean
}

const Step: React.FC<StepProps> = ({ number, title, description, isLast }) => (
  <div className="flex gap-6 relative">
    {/* Step number + connector */}
    <div className="flex flex-col items-center">
      <div className="w-12 h-12 rounded-full bg-[#111827] text-white flex items-center justify-center font-semibold text-[16px] flex-shrink-0 z-10">
        {number}
      </div>
      {!isLast && (
        <div className="w-px flex-1 bg-gradient-to-b from-[#111827]/30 to-transparent mt-2 min-h-[40px]" />
      )}
    </div>

    {/* Content */}
    <div className="pb-10">
      <h3 className="text-title text-[#111827] mb-2">{title}</h3>
      <p className="text-body text-[#4B5563]">{description}</p>
    </div>
  </div>
)

const HowItWorksSection: React.FC = () => {
  const steps = [
    {
      number: '1',
      title: 'Connect your store',
      description:
        'Install the Shopify app. Zipchat learns your products, policies, and FAQs automatically.',
    },
    {
      number: '2',
      title: 'Customize your agent',
      description:
        'Set your tone, rules, and goals. No coding required.',
    },
    {
      number: '3',
      title: 'Watch sales grow',
      description:
        'Your AI agent works 24/7 answering questions and recovering carts.',
    },
  ]

  return (
    <section
      className="py-[80px] px-4"
      style={{
        background: 'linear-gradient(180deg, #f3efe9 0%, #d7e6ff 100%)',
      }}
    >
      <div className="max-w-[1080px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Header */}
          <div className="lg:sticky lg:top-32">
            <div className="inline-flex items-center gap-2 bg-white/60 border border-white/60 rounded-full px-4 py-1.5 mb-6">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="7" r="6" stroke="#111827" strokeWidth="1.2" />
                <path d="M7 4v4l2.5 2.5" stroke="#111827" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
              <span className="text-[12px] font-medium text-[#374151]">Quick setup</span>
            </div>

            <h2 className="text-h2 text-[#111827] mb-6">
              Up and running in minutes
            </h2>

            <p className="text-body-lg text-[#4B5563] mb-8">
              No developers, no complex setup. Zipchat plugs into your Shopify store in one click and starts working immediately.
            </p>

            <a href="#" className="btn-primary inline-flex">
              Get started now
              <svg className="ml-2" width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 5l4 3-4 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          {/* Right: Steps */}
          <div className="flex flex-col mt-4">
            {steps.map((step, i) => (
              <Step
                key={i}
                number={step.number}
                title={step.title}
                description={step.description}
                isLast={i === steps.length - 1}
              />
            ))}

            {/* Result card */}
            <div className="backdrop-blur-sm bg-white/70 border border-white/60 rounded-[20px] p-6 mt-2 shadow-lg">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M3 9l5 5 8-9" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div>
                  <p className="text-[14px] font-semibold text-[#111827]">Your AI agent is live!</p>
                  <p className="text-[12px] text-[#6B7280]">Ready to answer in 95+ languages</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-1 bg-white/60 rounded-[12px] p-3 text-center">
                  <p className="text-[22px] font-semibold text-[#111827]">24/7</p>
                  <p className="text-[11px] text-[#6B7280]">Always on</p>
                </div>
                <div className="flex-1 bg-white/60 rounded-[12px] p-3 text-center">
                  <p className="text-[22px] font-semibold text-[#111827]">&lt;1s</p>
                  <p className="text-[11px] text-[#6B7280]">Response time</p>
                </div>
                <div className="flex-1 bg-white/60 rounded-[12px] p-3 text-center">
                  <p className="text-[22px] font-semibold text-[#111827]">0</p>
                  <p className="text-[11px] text-[#6B7280]">Missed chats</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowItWorksSection
