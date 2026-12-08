import type { ReactNode } from "react";

// A small label. The orange is written here, outside the theme.
export function Badge({ children }: { children: ReactNode }) {
  return <span className="inline-block rounded-full bg-[#f97316] px-2 py-0.5 text-xs font-semibold text-surface">{children}</span>;
}
