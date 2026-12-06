"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// Module-level tracker persists across Next.js template.tsx remounts on route change
let lastVisitedPathname: string | null = null;

function isTradeRoute(path: string | null) {
  return Boolean(path?.startsWith("/marketplace") || path?.startsWith("/idsonsell"));
}

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const [slideDir] = useState<number>(() => {
    if (!lastVisitedPathname || lastVisitedPathname === pathname) return 0;
    if (lastVisitedPathname === "/" && isTradeRoute(pathname)) return 1;
    if (isTradeRoute(lastVisitedPathname) && pathname === "/") return -1;
    return 0;
  });

  useEffect(() => {
    lastVisitedPathname = pathname;
  }, [pathname]);

  if (pathname?.startsWith("/owner-panal")) {
    return <>{children}</>;
  }

  const isModeSwitch = slideDir !== 0;

  return (
    <motion.div
      key={pathname}
      initial={
        isModeSwitch
          ? {
              opacity: 0.35,
              x: slideDir === 1 ? "14%" : "-14%",
              scale: 0.985,
            }
          : {
              opacity: 0,
              x: 0,
              y: 4,
            }
      }
      animate={{
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
      }}
      transition={
        isModeSwitch
          ? {
              duration: 0.32,
              ease: [0.22, 1, 0.36, 1],
            }
          : {
              duration: 0.22,
              ease: [0.16, 1, 0.3, 1],
            }
      }
      transformTemplate={(latest, generated) => {
        if (
          (latest.x === 0 || latest.x === "0px" || latest.x === "0%") &&
          (latest.y === 0 || latest.y === "0px" || latest.y === undefined) &&
          (latest.scale === 1 || latest.scale === undefined)
        ) {
          return "none";
        }
        return generated;
      }}
      className="w-full overflow-x-clip"
    >
      {children}
    </motion.div>
  );
}
