import Image from "next/image";
import Link from "next/link";
import ParallaxImage from "@/components/ParallaxImage";

const buttonClass =
  "inline-flex h-[44px] w-[112px] items-center justify-center rounded-full bg-white px-3 text-[14px] font-bold text-black transition-transform duration-300 hover:-translate-y-0.5 hover:bg-zinc-100 xl:h-[67px] xl:w-[150px] xl:px-4 xl:text-[20px]";

const workCards = [
  {
    title: "amio",
    href: "/amio",
    image: "/projects/amio-cover.png",
    alt: "Amio case cover",
  },
  {
    title: "sportcast",
    href: "/sportcast",
    image: "/projects/sportcast-cover.png",
    alt: "Sportcast case cover",
  },
  {
    title: "qube.trade",
    href: "/qube-trade",
    image: "/projects/tinder-cover.png",
    alt: "Qube.trade case cover",
  },
];

export default function Home() {
  return (
    <div
      className="min-h-screen w-full min-w-0 overflow-x-hidden bg-black text-white"
      style={{ fontFamily: "'Ysabeau Infant', serif" }}
    >
      <main className="page-container mt-[20px] mb-[56px] flex min-w-0 flex-col gap-[44px] overflow-x-hidden xl:mt-[50px] xl:mb-[122px] xl:gap-[100px]">
        <section
          className="relative h-[520px] max-w-full overflow-visible rounded-[28px] border border-[#464646] bg-black p-[14px] xl:h-[1030px] xl:rounded-[50px] xl:p-[30px]"
          style={{
            zIndex: 10,
            position: "relative",
          }}
        >
          <div className="pointer-events-none absolute inset-0 rounded-[28px] bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.07),transparent_50%)] xl:rounded-[50px]" />
          <div className="relative z-10 flex h-full flex-col">
            <div className="flex items-center justify-between">
              <a
                className={buttonClass}
                href="https://www.linkedin.com/in/tёma-barinov/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Linkedin
              </a>
              <a className={buttonClass} href="mailto:barinovtem@gmail.com">
                Contact
              </a>
            </div>

            <div className="flex flex-1 items-center justify-center px-4 text-center">
              <h1 className="max-w-full text-[38px] uppercase leading-[42px] tracking-[0.02em] text-zinc-100 xl:text-[80px] xl:leading-[80px]">
                I'm Designer with a strong focus on fintech products
              </h1>
            </div>
          </div>

          <div className="pointer-events-none absolute bottom-[-1px] left-1/2 z-20 h-[3px] w-[86px] -translate-x-1/2 bg-black" />
          <div className="pointer-events-none absolute bottom-[-20px] left-1/2 z-30 h-[20px] w-[86px] -translate-x-1/2">
            <svg
              width="86"
              height="20"
              viewBox="0 0 86 20"
              fill="none"
              aria-hidden="true"
              className="absolute left-0 top-0"
            >
              <path
                d="M1 1C19 1 25 17 43 17C61 17 67 1 85 1"
                stroke="#464646"
                strokeWidth="1"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="pointer-events-none absolute bottom-[-3px] left-1/2 z-40 h-[17px] w-[30px] -translate-x-1/2">
            <Image
              src="/icons/hero-chevron.svg"
              alt=""
              width={30}
              height={17}
              className="block"
              aria-hidden="true"
            />
          </div>
        </section>

        <section className="max-w-full overflow-hidden rounded-[28px] bg-white p-[16px] text-black xl:rounded-[50px] xl:p-[50px]">
          <div className="grid h-full min-w-0 grid-cols-1 gap-[16px] xl:grid-cols-2 xl:grid-rows-2 xl:gap-[50px]">
            <div className="flex h-[180px] items-center justify-center rounded-[28px] bg-transparent p-3 xl:h-[440px] xl:rounded-[50px]">
              <h2 className="max-w-full text-center text-[42px] uppercase leading-[1] tracking-[0.02em] xl:text-[80px]">
                Selected works
              </h2>
            </div>

            {workCards.map((card, index) => (
              <Link
                key={card.title}
                href={card.href}
                className="group relative h-[220px] max-w-full overflow-hidden rounded-[24px] bg-zinc-200 xl:h-[440px] xl:rounded-[50px]"
              >
                <ParallaxImage
                  src={card.image}
                  alt={card.alt}
                  priority={index < 2}
                  sizes="(max-width: 768px) 46vw, (max-width: 1200px) 40vw, 620px"
                  className="h-full"
                  speed={0.06}
                  range={45}
                  scale={1.06}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </Link>
            ))}
          </div>
        </section>

        <section
          className="flex h-[520px] max-w-full flex-col items-center overflow-hidden rounded-[28px] border border-[#464646] bg-black xl:h-[1030px] xl:rounded-[50px]"
        >
          <div className="mt-[220px] text-center xl:mt-[467px]">
            <h3 className="max-w-full text-[38px] uppercase leading-[1.03] tracking-[0.02em] text-zinc-100 xl:text-[80px]">
              Let&apos;s build together
            </h3>
          </div>
          <div className="mt-[48px] flex items-center justify-center gap-[16px] xl:mt-[90px] xl:gap-[50px]">
            <a className={buttonClass} href="mailto:barinovtem@gmail.com">
              Contact
            </a>
            <a
              className={buttonClass}
              href="https://www.linkedin.com/in/tёma-barinov/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Linkedin
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
