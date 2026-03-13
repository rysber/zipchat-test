import React from 'react'

interface ChannelCardProps {
  icon: React.ReactNode
  name: string
  description: string
  comingSoon?: boolean
}

const ChatBubbleIcon: React.FC = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
    <path
      d="M4 6a2 2 0 012-2h16a2 2 0 012 2v12a2 2 0 01-2 2H8l-4 4V6z"
      fill="#111827"
    />
    <path d="M9 11h10M9 15h7" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

const WhatsAppIcon: React.FC = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
    <circle cx="14" cy="14" r="13" fill="#25D366" />
    <path
      d="M19.5 17.5c-.3.8-1.5 1.5-2.4 1.7-1.5.3-5.5-1.2-7.9-5.8-.7-1.4-.4-3 .4-3.8.3-.3.7-.4 1-.2l1.5.7c.4.2.5.6.4 1l-.4 1.2c-.1.3 0 .6.2.8 1 1.2 2.2 2 3.5 2.4.3.1.6 0 .8-.2l1-1c.3-.3.7-.3 1 0l1.5 1.1c.3.2.4.7.4 1.1z"
      fill="white"
    />
  </svg>
)

const EmailIcon: React.FC = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
    <rect x="2" y="6" width="24" height="16" rx="3" fill="#4F46E5" />
    <path d="M2 9l12 8 12-8" stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
)

const InstagramIcon: React.FC = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
    <defs>
      <linearGradient id="ig-grad" x1="0" y1="28" x2="28" y2="0">
        <stop offset="0%" stopColor="#F58529" />
        <stop offset="50%" stopColor="#DD2A7B" />
        <stop offset="100%" stopColor="#8134AF" />
      </linearGradient>
    </defs>
    <rect width="28" height="28" rx="8" fill="url(#ig-grad)" />
    <circle cx="14" cy="14" r="5" stroke="white" strokeWidth="1.5" />
    <circle cx="20" cy="8" r="1.5" fill="white" />
  </svg>
)

const MessengerIcon: React.FC = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
    <defs>
      <linearGradient id="msg-grad" x1="0" y1="28" x2="28" y2="0">
        <stop offset="0%" stopColor="#0078FF" />
        <stop offset="100%" stopColor="#00C6FF" />
      </linearGradient>
    </defs>
    <circle cx="14" cy="14" r="13" fill="url(#msg-grad)" />
    <path
      d="M14 7C9.6 7 6 10.2 6 14.2c0 2.2 1 4.1 2.6 5.5v3.3l3-1.7c.8.2 1.6.3 2.4.3 4.4 0 8-3.2 8-7.2S18.4 7 14 7zm.8 9.7L12.4 14l-4.8 2.7 5.2-5.5 2.4 2.7 4.7-2.7-5.1 5.5z"
      fill="white"
    />
  </svg>
)

const ArrowRightIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M2 7h10M8 4l4 3-4 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const ChannelCard: React.FC<ChannelCardProps> = ({ icon, name, description, comingSoon }) => (
  <div className="flex-1 min-w-[180px] backdrop-blur-sm bg-white/80 border border-white/60 rounded-[16px] p-5 flex flex-col gap-4 min-h-[220px] hover:bg-white/90 transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5">
    <div>{icon}</div>
    <div className="flex-1">
      <h3 className="text-title text-[#111827] mb-2">{name}</h3>
      <p className="text-small text-[#4B5563]">{description}</p>
    </div>
    <div>
      {comingSoon ? (
        <span className="inline-flex items-center px-3 py-1 bg-[#F3F4F6] text-[#6B7280] text-[11px] font-medium rounded-full">
          coming soon
        </span>
      ) : (
        <a
          href="#"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#111827] hover:gap-2.5 transition-all duration-150 cursor-pointer group"
        >
          See in action
          <ArrowRightIcon />
        </a>
      )}
    </div>
  </div>
)

const ChannelsSection: React.FC = () => {
  const channels = [
    {
      icon: <ChatBubbleIcon />,
      name: 'Chat bubble',
      description: 'On-site AI that guides and converts.',
    },
    {
      icon: <WhatsAppIcon />,
      name: 'WhatsApp',
      description: '1:1 selling and recovery on autopilot.',
    },
    {
      icon: <EmailIcon />,
      name: 'Emails',
      description: 'Automated replies that sound human.',
    },
    {
      icon: <InstagramIcon />,
      name: 'Instagram',
      description: 'DMs that answer and sell.',
      comingSoon: true,
    },
    {
      icon: <MessengerIcon />,
      name: 'Messenger',
      description: 'DMs that answer and sell.',
      comingSoon: true,
    },
  ]

  return (
    <section className="py-[80px] px-4 overflow-hidden relative">
      {/* Background */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: 'linear-gradient(135deg, #111827 0%, #1e293b 50%, #0f172a 100%)',
        }}
      />
      {/* Subtle gradient blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-10 -z-10"
        style={{ background: 'radial-gradient(circle, #b6e8ff, transparent)' }} />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full opacity-10 -z-10"
        style={{ background: 'radial-gradient(circle, #d7e6ff, transparent)' }} />

      <div className="max-w-[1080px] mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-h2 text-white mb-4">
            One AI Agent. Every customer touchpoint.
          </h2>
          <p className="text-body-lg text-white/60 max-w-[520px] mx-auto">
            Connect with customers wherever they are — without juggling tools or teams.
          </p>
        </div>

        {/* Channel cards */}
        <div className="flex flex-wrap gap-4">
          {channels.map((channel, i) => (
            <ChannelCard
              key={i}
              icon={channel.icon}
              name={channel.name}
              description={channel.description}
              comingSoon={channel.comingSoon}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default ChannelsSection
