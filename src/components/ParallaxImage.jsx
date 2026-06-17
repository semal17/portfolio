"use client";

import Image from "next/image";
import useParallaxTransform from "@/components/useParallaxTransform";

export default function ParallaxImage({
  src,
  alt,
  speed = 0.08,
  range = 60,
  scale = 1.08,
  className = "",
  imgClassName = "",
  imageClassName = "",
  style,
  sizes = "100vw",
  priority = false,
  ...props
}) {
  const { outerRef, innerRef, baseTransform } = useParallaxTransform({
    speed,
    range,
    scale,
  });

  return (
    <div
      ref={outerRef}
      className={`relative w-full min-w-0 max-w-full overflow-hidden ${className}`}
      style={style}
    >
      <div
        ref={innerRef}
        className={`absolute inset-0 will-change-transform ${imgClassName}`}
        style={{ transform: baseTransform }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-cover ${imageClassName}`}
          {...props}
        />
      </div>
    </div>
  );
}
