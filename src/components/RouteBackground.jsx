"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const HOME_BACKGROUND = "#000000";
const DEFAULT_BACKGROUND = "#ffffff";

export default function RouteBackground() {
  const pathname = usePathname();

  useEffect(() => {
    const isHome = pathname === "/";
    const color = isHome ? HOME_BACKGROUND : DEFAULT_BACKGROUND;
    const mode = isHome ? "black" : "white";

    document.documentElement.dataset.routeBackground = mode;
    document.body.dataset.routeBackground = mode;
    document.documentElement.style.backgroundColor = color;
    document.body.style.backgroundColor = color;
  }, [pathname]);

  return null;
}
