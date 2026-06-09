"use client";

import dynamic from "next/dynamic";

import { appConfig } from "@/config/app.config";
import { ModuleDisabled } from "@/modules/module-disabled";

const MarkdownEditor = dynamic(
  () => import("@/modules/markdown").then((m) => m.MarkdownEditor),
  { ssr: false, loading: () => <p className="text-sm text-muted-foreground">Loading…</p> },
);

export default function MarkdownExamplePage() {
  if (!appConfig.features.markdown) return <ModuleDisabled feature="markdown" />;
  return <MarkdownEditor />;
}
