import NextProjectBanner from '@/components/NextProjectBanner';
import ParallaxImage from '@/components/ParallaxImage';

const nextProjects = [
  { title: 'Amio', href: '/amio', cover: '/projects/amio-cover.png' },
  { title: 'Sportcast', href: '/sportcast', cover: '/projects/sportcast-cover.png' },
];

const heroText =
  'The common element among these platforms is the use of a simple, gamified user interface (usually swiping) to facilitate quick filtering and matching based on predefined criteria, making the traditionally complex worlds of investing.';

const sections = [
  {
    title: 'COMMON CHARTS',
    body:
      'The most common types of investing graphs include line charts and candlestick charts, with each offering a different level of detail. Line charts are simpler and better for long-term trend analysis, as they only plot closing prices over time. Candlestick charts, by contrast, offer more detail by visually representing the open, high, low, and close prices for each period, making them more suitable for short-term trading and market sentiment analysis.',
    notes: [
      {
        label: 'Line chart:',
        text:
          'A simple graph that plots a line connecting the closing prices of a security over a chosen time interval, like a day or a week.',
      },
      {
        label: 'Candlestick chart:',
        text:
          'A variation of the bar chart that is more visually intuitive, with a "body" representing the open-to-close price range and "wicks" or "shadows" showing the high and low.',
      },
    ],
    images: [
      { src: '/tinder/charts-line.png', alt: 'Line chart interface', wide: false },
      { src: '/tinder/charts-candles.png', alt: 'Candlestick chart interface', wide: false },
      { src: '/tinder/charts-horizontal.png', alt: 'Horizontal trading chart', wide: true },
    ],
  },
  {
    title: 'STOP LOSS AND TAKE PROFIT',
    body:
      'Stop-loss and take-profit orders are automated tools used in trading to manage risk. A stop-loss order is a tool to minimize losses by automatically closing a position when the price hits a predetermined level, while a take-profit order automatically closes a position to secure gains when a target price is reached. By setting these levels in advance, traders can reduce emotional decision-making, which is one of the main benefits of using them.',
    notes: [
      {
        label: 'Stop-loss (SL) order:',
        text:
          'You set a specific price at which your position will be automatically closed if the market moves against you. For instance, if you buy a stock at $50 and set a stop-loss at $45, your shares will be sold if the price falls to $45, limiting your potential loss.',
      },
      {
        label: 'Take-profit (TP) order:',
        text:
          'You set a price target where the system will automatically sell your position to lock in your profits. For example, if you buy a stock at $50 and set a take-profit at $56, the stock will be sold once the price reaches $56, securing your gain.',
      },
    ],
    images: [
      { src: '/tinder/sl.png', alt: 'Stop loss trading screen', wide: false },
      { src: '/tinder/tp.png', alt: 'Take profit trading controls', wide: false },
    ],
  },
  {
    title: 'DEPTH OF MARKET',
    body:
      "DOM stands for Depth of Market, also known as the order book. It is a real-time metric that measures the supply and demand for an asset by displaying the volume of open buy (bid) and sell (ask) orders at different price levels. This helps traders gauge market liquidity and anticipate the impact of large buy or sell orders on an asset's price.",
    notes: [
      {
        label: 'Bid side:',
        text: 'Shows the highest prices buyers are willing to pay and the corresponding volumes.',
      },
      {
        label: 'Ask side:',
        text: 'Shows the lowest prices sellers are willing to accept and the corresponding volumes.',
      },
    ],
    images: [
      { src: '/tinder/market-info.png', alt: 'Market information screen', wide: false },
      { src: '/tinder/dom.png', alt: 'Depth of market order book', wide: false },
    ],
  },
  {
    title: 'PORTFOLIO',
    layout: 'masonry',
    body:
      'An investment portfolio is a collection of financial assets, such as stocks, bonds, and mutual funds, that an individual, company, or fund owns. The goal is to maximize returns while managing risk, which is achieved through diversification across different asset classes.',
    notes: [
      {
        label: 'Withdraw:',
        text:
          'traders can withdraw funds from their brokerage accounts via several methods, following a standardized process involving identity verification and anti-money laundering regulations.',
      },
      {
        label: 'Deposit:',
        text:
          "funds into their brokerage accounts using various methods, including bank cards, wire transfers, digital wallets, and sometimes cryptocurrencies. The best method depends on a trader's need for speed, transaction fees, and convenience.",
      },
    ],
    images: [
      { src: '/tinder/portfolio.png', alt: 'Portfolio account screen', size: 'tall' },
      { src: '/tinder/swipe-up.png', alt: 'Swipe up to buy interaction', size: 'short' },
      { src: '/tinder/confirm.png', alt: 'Investment confirmation screen', size: 'short' },
      { src: '/tinder/actives.png', alt: 'Active portfolio screen', size: 'tall' },
      { src: '/tinder/full-trade.png', alt: 'Full trading portfolio view', wide: true },
    ],
  },
];

function BowTieMark() {
  return (
    <svg
      width="90"
      height="52"
      viewBox="0 0 90 52"
      fill="none"
      aria-hidden="true"
      className="mx-auto"
    >
      <path d="M0 0L45 26L0 52V0Z" fill="white" />
      <path d="M90 0L45 26L90 52V0Z" fill="white" />
    </svg>
  );
}

function TextBlock({ label, text }) {
  return (
    <p className="min-w-0 max-w-full text-[15px] leading-[1.7] text-[#1f1f1f] xl:text-[16px] xl:leading-[2]">
      <strong className="font-bold">{label}</strong> {text}
    </p>
  );
}

function SectionImage({ src, alt, wide }) {
  return (
    <ParallaxImage
      src={src}
      alt={alt}
      className={
        wide
          ? 'h-[300px] rounded-[24px] bg-black xl:col-span-2 xl:h-[649px] xl:rounded-[50px]'
          : 'h-[300px] rounded-[24px] bg-black xl:h-[649px] xl:rounded-[50px]'
      }
      sizes={wide ? '1340px' : '(max-width: 767px) calc(100vw - 32px), (max-width: 1380px) 50vw, 645px'}
    />
  );
}

function MasonryImage({ src, alt, size }) {
  return (
    <ParallaxImage
      src={src}
      alt={alt}
      className={`rounded-[24px] bg-black xl:rounded-[50px] ${
        size === 'short' ? 'h-[280px] xl:h-[496px]' : 'h-[320px] xl:h-[649px]'
      }`}
      sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1380px) 50vw, 645px"
    />
  );
}

function PortfolioImages({ images }) {
  const [portfolio, swipeUp, confirm, actives, fullTrade] = images;

  return (
    <div className="mt-[28px] min-w-0 xl:mt-[50px]">
      <div className="grid min-w-0 grid-cols-1 gap-[16px] xl:grid-cols-2 xl:gap-[50px]">
        <div className="flex min-w-0 flex-col gap-[16px] xl:gap-[50px]">
          <MasonryImage {...portfolio} />
          <MasonryImage {...confirm} />
        </div>
        <div className="flex min-w-0 flex-col gap-[16px] xl:gap-[50px]">
          <MasonryImage {...swipeUp} />
          <MasonryImage {...actives} />
        </div>
      </div>
      <div className="mt-[16px] min-w-0 xl:mt-[50px]">
        <SectionImage {...fullTrade} />
      </div>
    </div>
  );
}

function ContentSection({ section }) {
  return (
    <section className="page-container mt-[56px] min-w-0 overflow-hidden xl:mt-[100px]">
      <h2 className="max-w-full text-[34px] font-bold uppercase leading-none text-black xl:text-[45px]">
        {section.title}
      </h2>
      <p className="mt-[18px] max-w-full text-[15px] leading-[1.7] text-[#000000] xl:mt-[30px] xl:text-[16px] xl:leading-[2]">
        {section.body}
      </p>
      <div className="mt-[18px] grid min-w-0 grid-cols-1 gap-[14px] xl:mt-[30px] xl:grid-cols-2 xl:gap-[50px]">
        {section.notes.map((note) => (
          <TextBlock key={note.label} label={note.label} text={note.text} />
        ))}
      </div>
      {section.layout === 'masonry' ? (
        <PortfolioImages images={section.images} />
      ) : (
        <div className="mt-[28px] grid min-w-0 grid-cols-1 gap-[16px] xl:mt-[50px] xl:grid-cols-2 xl:gap-[50px]">
          {section.images.map((image) => (
            <SectionImage
              key={image.src}
              src={image.src}
              alt={image.alt}
              wide={image.wide}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default function QubeTradePage() {
  return (
    <div
      className="min-h-screen w-full min-w-0 overflow-x-hidden bg-white text-black"
      style={{ fontFamily: "'Satoshi', 'Inter', Arial, sans-serif" }}
    >
      <main className="min-w-0 overflow-x-hidden pb-[56px] pt-[20px] xl:pb-[100px] xl:pt-[50px]">
        <section className="page-container min-w-0 overflow-hidden">
          <div className="relative h-[520px] max-w-full overflow-hidden rounded-[24px] bg-black xl:h-[1050px] xl:rounded-[50px]">
            <ParallaxImage
              src="/tinder/head.png"
              alt="Tinder for Investor trading interface"
              className="h-full"
              sizes="1340px"
              priority
              speed={0.05}
              range={45}
            />
            <div
              className="absolute inset-x-[18px] top-[40px] z-10 text-center text-white xl:inset-x-0 xl:top-[83px]"
              style={{ fontFamily: "'Gotham Rounded', sans-serif" }}
            >
              <BowTieMark />
              <h1 className="mt-[18px] max-w-full text-[24px] font-bold uppercase leading-[1.15] tracking-[0.08em] xl:mt-[24px] xl:text-[50px] xl:leading-none xl:tracking-[0.12em]">
                TINDER FOR INVESTOR
              </h1>
              <p className="mx-auto mt-[24px] max-w-[680px] text-[14px] leading-[22px] xl:mt-[50px] xl:text-[20px] xl:leading-[32px]">
                {heroText}
              </p>
            </div>
          </div>
        </section>

        {sections.map((section) => (
          <ContentSection key={section.title} section={section} />
        ))}
      </main>

      <NextProjectBanner projects={nextProjects} />
    </div>
  );
}
