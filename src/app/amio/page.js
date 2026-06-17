import Image from "next/image";
import ImageToggle from "@/components/ImageToggle";
import NextProjectBanner from "@/components/NextProjectBanner";
import ParallaxImage from "@/components/ParallaxImage";

const nextProjects = [
  {
    title: "Sportcast",
    href: "/sportcast",
    cover: "/projects/sportcast-cover.png",
  },
  {
    title: "Tinder for Investor",
    href: "/qube-trade",
    cover: "/projects/tinder-cover.png",
  },
];

const internetBankingItems = [
  {
    label: "Account Management:",
    text: "View real-time balances, transaction histories, and export detailed statements.",
  },
  {
    label: "Transfer:",
    text: "Perform internal, local (P2P via phone number), and international (SWIFT) money transfers.",
  },
  {
    label: "Payments:",
    text: "Pay for utilities, government fees, and police traffic fines directly from the dashboard.",
  },
  {
    label: "Currency Exchange:",
    text: "Convert funds between AMD, USD, EUR, and RUB at competitive digital rates.",
  },
  {
    label: "Loan & Deposit Control:",
    text: "View credit liabilities, make loan payments, open deposits, and purchase bank bonds online.",
  },
];

const transferItems = [
  {
    label: "Internal transfers:",
    text: "Remittances within RA are made within one business day.",
  },
  {
    label: "Card to Card Transfer:",
    text: "Customers can make instant money transfers from card to card using the transfer service.",
  },
  {
    label: "Express money transfers:",
    text: "Bank makes international money transfers in different currencies to different countries of the world.",
  },
  {
    label: "International transfers:",
    text: "International transfers with Amio Bank are unlimited. The bank provides fast and secure cross-border payments for individuals and legal entities.",
  },
];

const dashboardItems = [
  {
    label: "Utility Payments:",
    text: "The Utility Payments feature in the AMIO Internet-Bank is designed to simplify your monthly routine by connecting directly to service providers.",
  },
  {
    label: "Transaction History:",
    text: "A section serves as your digital ledger, providing full transparency of your financial activity.",
  },
  {
    label: "Loans and Deposits:",
    text: "Amio Bank offers a diverse portfolio of loan and deposite products, all of which can be managed directly through your Online Banking dashboard.",
  },
  {
    label: "Exchange rates:",
    text: "Managing currency is streamlined with real-time data and integrated conversion tools.",
  },
  {
    label: "Montly operation:",
    text: "Monthly operations are designed to be automated and easy to track.",
  },
];

const websiteItems = [
  {
    label: "The Individuals:",
    text: "Section of the Amio Bank website is structured to provide a digital-first banking experience like a Service Packages, Cards & Money Transfers and Loan Products",
  },
  {
    label: "For Business:",
    text: "Solutions for SME lending, Merchant Services (POS terminals), and specialized Business Packages.",
  },
];

const onboardingItems = [
  {
    label: "Digital Onboarding for New Customers:",
    text: "The system uses biometric authentication and real-time identity checks.",
  },
  {
    label: "Service Activation for Existing Customers:",
    text: "For existing customers, service activation is designed to be instant and self-service through the digital ecosystem.",
  },
  {
    label: "For Non-Residents:",
    text: "For non-residents, the service activation and onboarding process is slightly more rigorous due to international compliance standards and Armenian banking regulations.",
  },
];

const ecosystemItems = [
  {
    label: "AMIO Bank official site:",
    text: "Regular updates on new digital card offerings, cashback programs, and award-winning biometric solutions like FacePass-Amio.",
  },
  {
    label: "Internet Banking:",
    text: "A secure platform for managing accounts, tracking transactions, and paying bills remotely.",
  },
  {
    label: "Mobile:",
    text: "The mobile app supports biometric authentication (face or fingerprint ID) for faster and safer logins.",
  },
];

const designSystemItems = [
  {
    label: "Minimalism & Clarity:",
    text: "Screens are designed to avoid visual overload by prioritizing essential data and using expandable menus for advanced features.",
  },
  {
    label: "Color-Coded Functionality:",
    text: "Specific colors are used to visually separate app sections.",
  },
  {
    label: "Consistent Componentry:",
    text: "A structured UI kit includes standardized buttons, icons, and grids.",
  },
  {
    label: "Digital Platforms:",
    text: "The interface uses the brand's signature colors and modern typography to enhance accessibility.",
  },
];

const cardToggleOptions = [
  {
    label: "Light",
    src: "/amio/cards-light.png",
    alt: "Amio cards interface in light mode",
  },
  {
    label: "Dark",
    src: "/amio/cards-dark.png",
    alt: "Amio cards interface in dark mode",
  },
];

const dashboardToggleOptions = [
  {
    label: "Light",
    src: "/amio/dash-light.png",
    alt: "Amio dashboard interface in light mode",
  },
  {
    label: "Dark",
    src: "/amio/dash-dark.png",
    alt: "Amio dashboard interface in dark mode",
  },
];

const websiteToggleOptions = [
  {
    label: "Main",
    src: "/amio/web-main.png",
    alt: "Amio Bank website main page",
  },
  {
    label: "Cards",
    src: "/amio/web-cards.png",
    alt: "Amio Bank website cards page",
  },
  {
    label: "About",
    src: "/amio/web-about.png",
    alt: "Amio Bank website about page",
  },
];

function SectionHeading({ children }) {
  return (
    <h2 className="max-w-full text-[30px] font-bold leading-[36px] text-[#333333] xl:text-[35px] xl:leading-[42px]">
      {children}
    </h2>
  );
}

function Lead({ children, className = "" }) {
  return (
    <p
      className={`mt-[18px] max-w-full text-[17px] leading-[28px] text-black xl:mt-[28px] xl:text-[20px] xl:leading-[32px] ${className}`}
    >
      {children}
    </p>
  );
}

function BulletList({ items, className = "" }) {
  return (
    <ul
      className={`mt-[20px] max-w-full space-y-[16px] text-[15px] leading-[24px] text-[#222222] xl:mt-[26px] xl:space-y-[22px] xl:text-[16px] xl:leading-[26px] ${className}`}
    >
      {items.map((item) => (
        <li key={item.label} className="flex min-w-0 gap-[10px] xl:gap-[12px]">
          <span className="mt-[10px] h-[4px] w-[4px] flex-none rounded-full bg-[#11bfd2] xl:mt-[11px]" />
          <span className="min-w-0">
            <strong className="font-bold">{item.label}</strong> {item.text}
          </span>
        </li>
      ))}
    </ul>
  );
}

function CaseImage({ src, alt, width, height, priority = false }) {
  return (
    <ParallaxImage
      src={src}
      alt={alt}
      sizes="(max-width: 1380px) 100vw, 1340px"
      className="w-full min-w-0 max-w-full rounded-[24px] xl:rounded-[50px]"
      style={{ aspectRatio: `${width} / ${height}` }}
      priority={priority}
      speed={0.06}
      range={50}
    />
  );
}

function SplitSection({ children, className = "" }) {
  return (
    <section
      className={`mt-[56px] grid min-w-0 grid-cols-1 items-center gap-[28px] xl:mt-[100px] xl:grid-cols-[645px_1fr] xl:gap-[104px] ${className}`}
    >
      {children}
    </section>
  );
}

function Hero() {
  return (
    <section className="relative min-w-0 max-w-full overflow-hidden">
      <CaseImage
        src="/amio/head.png"
        alt="Amio Bank overview on desktop"
        width={2680}
        height={2100}
        priority
      />
      <div className="absolute left-[22px] top-[44px] max-w-[calc(100%-44px)] xl:left-[86px] xl:top-[286px] xl:max-w-none">
        <Image
          src="/amio/logo.png"
          alt="AMIO Bank"
          width={620}
          height={280}
          priority
          className="h-auto w-[112px] xl:w-[310px]"
        />
        <p
          className="mt-[18px] w-[182px] text-[12px] font-normal leading-[18px] text-[#333333] xl:mt-[50px] xl:w-[403px] xl:text-[25.68px] xl:leading-[40px]"
          style={{ fontFamily: "'Roboto', Arial, sans-serif" }}
        >
          Amio Bank is a oldest bank in Armenia that underwent a complete
          rebranding in November 2023.
        </p>
      </div>
    </section>
  );
}

export default function AmioPage() {
  return (
    <main
      className="min-h-screen w-full min-w-0 overflow-x-hidden bg-white pt-[20px] text-black xl:pt-[50px]"
      style={{ fontFamily: "'Mardoto', Arial, sans-serif" }}
    >
      <div className="page-container min-w-0 overflow-x-hidden">
        <Hero />

        <SplitSection>
          <CaseImage
            src="/amio/internet-banking.png"
            alt="Amio internet banking dashboard"
            width={1290}
            height={1142}
          />
          <div className="min-w-0">
            <SectionHeading>Internet banking</SectionHeading>
            <Lead>
              Internet Banking is a convenient way to manage your finances
              available to both individuals and business entities.
            </Lead>
            <BulletList items={internetBankingItems} />
          </div>
        </SplitSection>

        <section className="mt-[56px] grid min-w-0 grid-cols-1 items-center gap-[28px] xl:mt-[100px] xl:grid-cols-[1fr_645px] xl:gap-[104px]">
          <div className="min-w-0">
            <SectionHeading>Easy way to money transfers</SectionHeading>
            <Lead>
              Amio Bank provides various money transfer services, including
              international systems like MoneyGram and InteliExpress, SWIFT
              transfers.
            </Lead>
            <BulletList items={transferItems} />
          </div>
          <CaseImage
            src="/amio/transfers.png"
            alt="Amio money transfer form"
            width={1290}
            height={1142}
          />
        </section>

        <section className="mt-[56px] min-w-0 xl:mt-[100px]">
          <ImageToggle options={cardToggleOptions} width={2680} height={1630} />
        </section>

        <section className="mt-[56px] min-w-0 xl:mt-[100px]">
          <div className="grid min-w-0 grid-cols-1 items-center gap-[28px] xl:grid-cols-[1fr_645px] xl:gap-[104px]">
            <div className="min-w-0">
              <SectionHeading>Dashboard</SectionHeading>
              <Lead>
                Dashboard serves as your personalized financial command center.
                It is designed to give you a complete overview of your wealth
                and obligations at a single glance.
              </Lead>
              <BulletList items={dashboardItems} />
            </div>
            <CaseImage
              src="/amio/dash.png"
              alt="Amio dashboard feature cards"
              width={1290}
              height={1142}
            />
          </div>

          <div className="mt-[28px] grid min-w-0 grid-cols-1 gap-[16px] xl:mt-[50px] xl:grid-cols-2 xl:gap-[50px]">
            <CaseImage
              src="/amio/operation.png"
              alt="Amio monthly operations analytics"
              width={1290}
              height={928}
            />
            <CaseImage
              src="/amio/loans.png"
              alt="Amio loans and deposits interface"
              width={1290}
              height={928}
            />
          </div>
        </section>

        <section className="mt-[56px] min-w-0 xl:mt-[100px]">
          <ImageToggle
            options={dashboardToggleOptions}
            width={2680}
            height={1630}
          />
        </section>

        <section className="mt-[56px] min-w-0 xl:mt-[100px]">
          <SectionHeading>Bank web-site</SectionHeading>
          <Lead>
            {"The official "}
            <a
              href="https://www.amiobank.am/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#008bd2] underline underline-offset-[3px]"
            >
              Amio Bank website
            </a>
            {
              " is the primary digital gateway for both Individual and Business banking in Armenia."
            }
          </Lead>
          <BulletList items={websiteItems} />

          <div className="mt-[28px] min-w-0 xl:mt-[50px]">
            <ImageToggle
              options={websiteToggleOptions}
              width={2680}
              height={1796}
            />
          </div>
        </section>

        <section className="mt-[56px] min-w-0 xl:mt-[100px]">
          <SectionHeading>On Boarding</SectionHeading>
          <Lead>
            The onboarding journey is designed to be streamlined, whether you
            are a brand-new customer or an existing one looking to go digital.
          </Lead>
          <BulletList items={onboardingItems} />

          <div className="mt-[28px] min-w-0 xl:mt-[50px]">
            <CaseImage
              src="/amio/onboarding.png"
              alt="Amio onboarding registration flow"
              width={2680}
              height={1674}
            />
          </div>
        </section>

        <SplitSection>
          <CaseImage
            src="/amio/ecosystem.png"
            alt="Amio mobile ecosystem"
            width={1290}
            height={910}
          />
          <div className="min-w-0">
            <SectionHeading>Ecosystem</SectionHeading>
            <Lead>
              The Amio Bank ecosystem is a digital-first financial platform
              designed to integrate banking, lifestyle rewards, and business
              tools into a single &quot;caring&quot; environment.
            </Lead>
            <BulletList items={ecosystemItems} />
          </div>
        </SplitSection>

        <section className="mt-[56px] grid min-w-0 grid-cols-1 items-center gap-[28px] xl:mt-[100px] xl:grid-cols-[1fr_645px] xl:gap-[104px]">
          <div className="min-w-0">
            <SectionHeading>Design System</SectionHeading>
            <Lead>
              The Amio Design System is the visual and functional framework
              introduced during the bank&apos;s total rebranding in November
              2023. It is built around a &quot;human-centric&quot; philosophy,
              moving away from traditional rigid banking aesthetics toward a
              &quot;bright, friendly, and caring&quot; persona.
            </Lead>
            <BulletList items={designSystemItems} />
          </div>
          <CaseImage
            src="/amio/design-system.png"
            alt="Amio design system components"
            width={1290}
            height={1282}
          />
        </section>
      </div>

      <div className="mt-[56px] xl:mt-[100px]">
        <NextProjectBanner projects={nextProjects} />
      </div>
    </main>
  );
}
