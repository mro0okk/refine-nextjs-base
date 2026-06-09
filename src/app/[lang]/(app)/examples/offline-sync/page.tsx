"use client";

import dynamic from "next/dynamic";

import { appConfig } from "@/config/app.config";
import { ModuleDisabled } from "@/modules/module-disabled";

const OfflineSyncDemo = dynamic(
  () => import("@/modules/offline-sync").then((m) => m.OfflineSyncDemo),
  { ssr: false, loading: () => <p className="text-sm text-muted-foreground">Loading…</p> },
);

export default function OfflineSyncExamplePage() {
  if (!appConfig.features.offlineSync)
    return <ModuleDisabled feature="offlineSync" />;
  return <OfflineSyncDemo />;
}
