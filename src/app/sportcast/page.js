import NextProjectBanner from '@/components/NextProjectBanner';
import ParallaxImage from '@/components/ParallaxImage';

const nextProjects = [
  { title: 'Amio', href: '/amio', cover: '/projects/amio-cover.png' },
  { title: 'Tinder for Investor', href: '/qube-trade', cover: '/projects/tinder-cover.png' },
];

const featureSections = [
  {
    title: 'Events',
    image: { src: '/sportcast/events.png', alt: 'Sportcast events screen', height: 673 },
    imageFirst: true,
    intro:
      'The design and functionality surrounding events in a betting app are crucial for the user experience:',
    bullets: [
      {
        label: 'Event Listing:',
        text:
          'Events are typically organized by sport, league, and date/time. Users can use filters and search functions to find specific events quickly.',
      },
      {
        label: 'Pre-match vs. Live:',
        text:
          'Events are categorized as either upcoming (pre-match) or currently in progress (in-play/live). Live events feature dynamic odds that change in real-time based on the action.',
      },
      {
        label: 'Event Details View:',
        text:
          'Tapping on an event opens a detailed screen showing all available markets and their associated odds.',
      },
      {
        label: 'Real-time Updates:',
        text:
          'For live events, the app receives real-time data feeds to update scores, statistics, and odds instantly. This allows users to make informed decisions and place bets during the game.',
      },
    ],
  },
  {
    title: 'Chat',
    image: { src: '/sportcast/chat.png', alt: 'Sportcast chat screens', height: 833 },
    imageFirst: false,
    intro:
      'We offer a live chat feature to assist users with general inquiries and platform-specific issues. This chat is primarily for customer service and can help with:',
    bullets: [
      {
        label: 'Transactions:',
        text:
          'Information about deposit/withdrawal methods, payment processing times, and troubleshooting transaction errors.',
      },
      {
        label: 'Technical Assistance:',
        text:
          'Resolving issues with the website or app functionality, live betting features, or game malfunctions.',
      },
      {
        label: 'Betting Rules:',
        text:
          'Answering questions about specific sports, types of bets, or promotions and bonuses.',
      },
      {
        label: 'Responsible Gambling Tools:',
        text:
          'Providing information and setting up responsible gaming features like deposit limits, stake limits, time-outs, or self-exclusion options.',
      },
    ],
  },
  {
    title: 'Customization',
    image: {
      src: '/sportcast/customization.png',
      alt: 'Sportcast customization settings',
      height: 707,
    },
    imageFirst: true,
    intro:
      'Customization in betting apps is a key feature designed to tailor the user experience to individual preferences, interests, and betting behaviors. This personalization helps improve engagement, retention, and overall user satisfaction.',
    bullets: [
      {
        label: 'Dark Mode/Light Mode:',
        text: 'Switching between themes for better visual comfort, especially at night.',
      },
      {
        label: 'Odds Format:',
        text: 'Selecting the preferred display for odds, such as Decimal, Fractional, or American.',
      },
      {
        label: 'Language, Date & Time:',
        text:
          'Betting apps offer robust customization options for language, date, and time to provide a localized, user-friendly experience for a global audience.',
      },
      {
        label: 'Dealing Interface:',
        text:
          'Customization of the dealing interface allows users to tailor the platform to their individual preferences and betting styles.',
      },
    ],
  },
];

const ticketIntroBullets = [
  {
    label: 'A bet graph',
    text:
      'is a visual tool, typically found on online betting exchanges or in live betting interfaces, that displays how the odds for a specific event or outcome have moved over time.',
  },
  {
    label: 'A single bet',
    text:
      'is the simplest and most common type of wager, where you place money on just one specific outcome.',
  },
  {
    label: 'The quote',
    text: 'refers to the odds that determine the potential payout for that bet.',
  },
];

const ticketBottomBullets = [
  {
    label: 'System/Full Cover bets:',
    text: 'A series of combination bets generated from a larger pool of selections.',
  },
  {
    label: 'A parlay',
    text: 'is a single, complex bet that combines two or more individual selections into one bet.',
  },
];

const ipadBullets = [
  {
    label: 'Split-Screen Functionality:',
    text:
      "Users may be able to use iPad's multitasking features to open the betting app alongside another app to help inform their bets.",
  },
  {
    label: 'Desktop-like Experience:',
    text:
      'The layout often mimics a desktop website, with prominent top menus and sidebars for easy access to different sports, account settings, and promotions.',
  },
];

const balanceBullets = [
  {
    label: 'Tracking Finances:',
    text: 'It allows users to monitor their spending, wins, and losses in real time.',
  },
  {
    label: 'Deposits & Withdrawals:',
    text: "It's the central account where money enters and leaves the platform.",
  },
  {
    label: 'Bonus/Restricted Balance (Non-Withdrawable Funds):',
    text: 'This part consists of funds awarded through promotions, free bets, or other bonuses.',
  },
];

const designSystemBullets = [
  {
    label: 'Speed and Efficiency:',
    text:
      'Accelerates the design and development lifecycle, allowing teams to release new features and update the UI faster.',
  },
  {
    label: 'Consistency and Trust:',
    text:
      'Builds user trust through a cohesive and predictable experience across all touchpoints.',
  },
  {
    label: 'Scalability:',
    text:
      'Allows the platform to grow and add new sports or betting types without compromising design quality or adding technical debt.',
  },
  {
    label: 'Focus on UX:',
    text:
      'Frees up designers and developers from reinventing basic components, allowing them to focus on complex, high-impact features.',
  },
];

function ProjectHero() {
  return (
    <section className="page-container min-w-0 overflow-hidden">
      <ParallaxImage
        src="/sportcast/head-with-logo.png"
        alt="Sportcast betting app at a football stadium"
        className="h-[360px] rounded-[24px] xl:h-[1050px] xl:rounded-[50px]"
        sizes="1340px"
        priority
        speed={0.05}
        range={45}
      />
    </section>
  );
}

function ImageCard({ image, wide = false }) {
  return (
    <ParallaxImage
      src={image.src}
      alt={image.alt}
      className={`${wide ? 'h-[300px]' : 'h-[320px]'} rounded-[24px] xl:h-[var(--image-height)] xl:rounded-[50px]`}
      style={{ '--image-height': `${image.height}px` }}
      sizes={wide ? '1340px' : '(max-width: 1380px) 50vw, 645px'}
    />
  );
}

function TextBullet({ label, text }) {
  return (
    <li>
      <strong className="font-bold">{label}</strong> {text}
    </li>
  );
}

function TextPanel({ title, intro, bullets }) {
  return (
    <div className="min-w-0 max-w-full">
      <h2 className="max-w-full text-[40px] font-bold leading-none text-[#018afa] xl:text-[60px]">{title}</h2>
      <p className="mt-[18px] max-w-full text-[17px] leading-[28px] text-black xl:mt-[28px] xl:text-[20px] xl:leading-[31px]">{intro}</p>
      {bullets?.length ? (
        <ul className="mt-[18px] max-w-full list-disc space-y-[14px] pl-[20px] text-[16px] leading-[26px] text-black xl:mt-[28px] xl:space-y-[22px] xl:pl-[24px] xl:text-[20px] xl:leading-[31px]">
          {bullets.map((bullet) => (
            <TextBullet key={bullet.label} label={bullet.label} text={bullet.text} />
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function TwoColumnFeature({ section }) {
  const image = <ImageCard image={section.image} />;
  const text = (
    <TextPanel title={section.title} intro={section.intro} bullets={section.bullets} />
  );

  return (
    <section className="page-container mt-[56px] min-w-0 overflow-hidden xl:mt-[100px]">
      <div className="grid min-w-0 grid-cols-1 items-center gap-[28px] xl:grid-cols-2 xl:gap-[104px]">
        {section.imageFirst ? image : text}
        {section.imageFirst ? text : image}
      </div>
    </section>
  );
}

function SplitBullets({ bullets }) {
  return (
    <div className="mt-[18px] grid min-w-0 grid-cols-1 gap-[12px] text-[15px] leading-[24px] text-black xl:mt-[24px] xl:grid-cols-2 xl:gap-[50px] xl:text-[16px] xl:leading-[28px]">
      {bullets.map((bullet) => (
        <ul key={bullet.label} className="list-disc pl-[20px]">
          <TextBullet label={bullet.label} text={bullet.text} />
        </ul>
      ))}
    </div>
  );
}

function TicketsSection() {
  return (
    <section className="page-container mt-[56px] min-w-0 overflow-hidden xl:mt-[100px]">
      <h2 className="max-w-full text-[40px] font-bold leading-none text-[#018afa] xl:text-[60px]">Tickets</h2>
      <p className="mt-[18px] max-w-full text-[17px] leading-[28px] text-black xl:mt-[24px] xl:text-[20px] xl:leading-[31px]">
        A bet is the fundamental action in gambling - risking money on an uncertain event.
      </p>
      <div className="mt-[18px] grid min-w-0 grid-cols-1 gap-[12px] text-[15px] leading-[24px] text-black xl:mt-[24px] xl:grid-cols-2 xl:gap-[50px] xl:text-[16px] xl:leading-[28px]">
        <ul className="list-disc space-y-[10px] pl-[20px]">
          <TextBullet label={ticketIntroBullets[0].label} text={ticketIntroBullets[0].text} />
        </ul>
        <ul className="list-disc space-y-[10px] pl-[20px]">
          <TextBullet label={ticketIntroBullets[1].label} text={ticketIntroBullets[1].text} />
          <TextBullet label={ticketIntroBullets[2].label} text={ticketIntroBullets[2].text} />
        </ul>
      </div>

      <div className="mt-[28px] min-w-0 xl:mt-[50px]">
        <ImageCard
          wide
          image={{ src: '/sportcast/tickets.png', alt: 'Sportcast ticket screens', height: 1050 }}
        />
      </div>

      <div className="mt-[16px] grid min-w-0 grid-cols-1 gap-[16px] xl:mt-[50px] xl:grid-cols-2 xl:gap-[50px]">
        <ImageCard
          image={{ src: '/sportcast/tickets-left.png', alt: 'System bets screen', height: 440 }}
        />
        <ImageCard
          image={{ src: '/sportcast/parlay.png', alt: 'Parlay bet screen', height: 440 }}
        />
      </div>

      <SplitBullets bullets={ticketBottomBullets} />
    </section>
  );
}

function IpadSection() {
  return (
    <section className="page-container mt-[56px] min-w-0 overflow-hidden xl:mt-[100px]">
      <h2 className="max-w-full text-[40px] font-bold leading-none text-[#018afa] xl:text-[60px]">iPad</h2>
      <p className="mt-[18px] max-w-[990px] text-[17px] leading-[28px] text-black xl:mt-[24px] xl:text-[20px] xl:leading-[31px]">
        The larger display allows for a more immersive and feature-rich interface that bridges the
        gap between a mobile phone and a desktop computer.
      </p>
      <SplitBullets bullets={ipadBullets} />
      <div className="mt-[28px] xl:mt-[50px]">
        <ImageCard
          wide
          image={{ src: '/sportcast/ipad.png', alt: 'Sportcast iPad interface', height: 1050 }}
        />
      </div>
    </section>
  );
}

function BalanceSection() {
  return (
    <section className="page-container mt-[56px] min-w-0 overflow-hidden xl:mt-[100px]">
      <div className="grid min-w-0 grid-cols-1 items-center gap-[28px] xl:grid-cols-2 xl:gap-[104px]">
        <TextPanel
          title="Balance"
          intro="Total amount of money a user has available within their online betting account to place wagers or withdraw. It is the central hub for managing your finances on the platform."
          bullets={balanceBullets}
        />
        <ImageCard
          image={{ src: '/sportcast/balance.png', alt: 'Sportcast balance screen', height: 833 }}
        />
      </div>
    </section>
  );
}

function DesignSystemSection() {
  return (
    <section className="page-container mt-[56px] min-w-0 overflow-hidden xl:mt-[100px]">
      <div className="grid min-w-0 grid-cols-1 items-center gap-[28px] xl:grid-cols-2 xl:gap-[104px]">
        <ImageCard
          image={{
            src: '/sportcast/design-system.png',
            alt: 'Sportcast design system overview',
            height: 746,
          }}
        />
        <TextPanel
          title="Design system"
          intro="A design system its primary goal is to ensure visual consistency, streamline the development process, and provide a fast, intuitive, and compliant user experience across all platforms."
          bullets={designSystemBullets}
        />
      </div>
    </section>
  );
}

export default function SportcastPage() {
  return (
    <div
      className="min-h-screen w-full min-w-0 overflow-x-hidden bg-white text-black"
      style={{ fontFamily: "'Inter', Arial, sans-serif" }}
    >
      <main className="min-w-0 overflow-x-hidden pb-[56px] pt-[20px] xl:pb-[100px] xl:pt-[50px]">
        <ProjectHero />

        {featureSections.map((section) => (
          <TwoColumnFeature key={section.title} section={section} />
        ))}

        <TicketsSection />
        <IpadSection />
        <BalanceSection />
        <DesignSystemSection />
      </main>

      <NextProjectBanner projects={nextProjects} />
    </div>
  );
}
