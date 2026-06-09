"use client";

import type { ReactNode } from "react";

import { TopNav } from "./top-nav";

/** Layout 2 (§B): no sidebar — nav merged into the top bar; same nav array as Layout 1. */
export function TopNavLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col">
      <TopNav />
      <main className="flex-1 p-4 md:p-6">{children}</main>
    </div>
  );
}
