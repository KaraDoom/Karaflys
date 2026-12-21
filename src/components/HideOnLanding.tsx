"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Hides the normal site header, footer and call bar on ad landing pages (/lp/...),
 *  which bring their own so the phone call is the only main action. */
export function HideOnLanding({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return pathname?.startsWith("/lp/") ? null : <>{children}</>;
}
