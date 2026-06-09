"use client";

import type { ReactNode } from "react";

import { appConfig } from "@/config/app.config";
import { SidebarLayout } from "./sidebar-layout";
import { TopNavLayout } from "./topnav-layout";

/** Dispatcher (§B): reads appConfig.layout and renders the matching shell. */
export function AppLayout({ children }: { children: ReactNode }) {
  if (appConfig.layout === "topnav") {
    return <TopNavLayout>{children}</TopNavLayout>;
  }
  return <SidebarLayout>{children}</SidebarLayout>;
}
