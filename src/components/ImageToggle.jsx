"use client";

import { useState } from "react";
import Image from "next/image";
import useParallaxTransform from "@/components/useParallaxTransform";

export default function ImageToggle({ options, width, height, sizes = "1340px" }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeWidth = `calc((100% - 8px) / ${options.length})`;
  const { outerRef, innerRef, baseTransform } = useParallaxTransform({
    speed: 0.06,
    range: 50,
    scale: 1.06,
  });

  return (
    <div className="w-full min-w-0 max-w-full">
      <div
        ref={outerRef}
        className="relative w-full min-w-0 max-w-full overflow-hidden rounded-[24px] xl:rounded-[50px]"
        style={{ aspectRatio: `${width} / ${height}` }}
      >
        <div
          ref={innerRef}
          className="absolute inset-0 will-change-transform"
          style={{ transform: baseTransform }}
        >
          {options.map((option, index) => (
            <Image
              key={option.src}
              src={option.src}
              alt={option.alt}
              fill
              sizes={sizes}
              className={`object-cover transition-opacity duration-500 ease-out ${
                activeIndex === index ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="mt-[22px] flex min-w-0 justify-center xl:mt-[40px]">
        <div
          className="relative grid h-[46px] max-w-full rounded-full border border-[#d8d8d8] bg-white p-[4px] xl:h-[54px]"
          style={{
            gridTemplateColumns: `repeat(${options.length}, minmax(min(96px, calc((100vw - 40px) / ${options.length})), 1fr))`,
          }}
        >
          <span
            className="pointer-events-none absolute left-[4px] top-[4px] h-[36px] rounded-full bg-[#e5e5e5] transition-transform duration-300 ease-out xl:h-[44px]"
            style={{
              width: activeWidth,
              transform: `translateX(${activeIndex * 100}%)`,
            }}
          />
          {options.map((option, index) => (
            <button
              key={option.label}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="relative z-10 h-[36px] rounded-full px-[16px] text-[14px] font-bold leading-[36px] text-[#333333] transition-colors duration-300 xl:h-[44px] xl:px-[28px] xl:text-[18px] xl:leading-[44px]"
              aria-pressed={activeIndex === index}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
