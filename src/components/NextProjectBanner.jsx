import Link from 'next/link';
import ParallaxImage from '@/components/ParallaxImage';

const TICKER_TEXT = 'NEXT PROJECT';
const REPEAT = 8;

const buttonClass =
  'inline-flex h-[44px] w-[112px] items-center justify-center rounded-full border border-black/10 bg-white px-3 text-[14px] font-bold text-black transition-colors duration-300 hover:bg-zinc-100 xl:h-[67px] xl:w-[150px] xl:px-4 xl:text-[20px]';

export default function NextProjectBanner({ projects }) {
  return (
    <section className="min-w-0 overflow-hidden bg-white text-black">
      <div className="overflow-hidden py-[14px] xl:py-[23px]">
        <div className="animate-marquee flex w-max">
          {Array.from({ length: REPEAT * 2 }).map((_, i) => (
            <span
              key={i}
              className="whitespace-nowrap px-[36px] text-[42px] uppercase leading-[56px] tracking-[-1px] xl:px-[90px] xl:text-[80px] xl:leading-[100px] xl:tracking-[-2px]"
              style={{
                fontFamily: "'Ysabeau Infant', serif",
                fontWeight: 400,
              }}
            >
              {TICKER_TEXT}
            </span>
          ))}
        </div>
      </div>

      <div className="page-container min-w-0 pb-[56px] pt-[44px] xl:pb-[100px] xl:pt-[100px]">
        <div className="flex min-w-0 flex-col justify-between xl:h-[607px]">
          <div className="grid min-w-0 grid-cols-1 gap-[16px] xl:grid-cols-2 xl:gap-[50px]">
            {projects.map((project) => (
              <Link
                key={project.href}
                href={project.href}
                className="group relative h-[220px] max-w-full overflow-hidden rounded-[24px] bg-zinc-100 xl:h-[420px] xl:rounded-[50px]"
                aria-label={`Open ${project.title} project`}
              >
                <ParallaxImage
                  src={project.cover}
                  alt={project.title}
                  sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1380px) calc((100vw - 50px) / 2), 645px"
                  className="h-full"
                  speed={0.06}
                  range={45}
                  scale={1.06}
                />
              </Link>
            ))}
          </div>

          <div className="mt-[28px] flex gap-[12px] xl:mt-0 xl:gap-[30px]">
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
        </div>
      </div>
    </section>
  );
}
