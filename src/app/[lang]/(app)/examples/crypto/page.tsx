"use client";

import dynamic from "next/dynamic";

import { appConfig } from "@/config/app.config";
import { ModuleDisabled } from "@/modules/module-disabled";

const CryptoDemo = dynamic(
  () => import("@/modules/crypto").then((m) => m.CryptoDemo),
  { ssr: false, loading: () => <p className="text-sm text-muted-foreground">Loading…</p> },
);

export default function CryptoExamplePage() {
  if (!appConfig.features.crypto) return <ModuleDisabled feature="crypto" />;
  return <CryptoDemo />;
}
