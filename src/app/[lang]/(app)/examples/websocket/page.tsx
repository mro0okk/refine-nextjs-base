"use client";

import dynamic from "next/dynamic";

import { appConfig } from "@/config/app.config";
import { ModuleDisabled } from "@/modules/module-disabled";

const WebSocketDemo = dynamic(
  () => import("@/modules/websocket").then((m) => m.WebSocketDemo),
  { ssr: false, loading: () => <p className="text-sm text-muted-foreground">Loading…</p> },
);

export default function WebSocketExamplePage() {
  if (!appConfig.features.websocket) return <ModuleDisabled feature="websocket" />;
  return <WebSocketDemo />;
}
