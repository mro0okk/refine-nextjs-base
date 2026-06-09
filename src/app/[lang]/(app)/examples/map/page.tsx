"use client";

import dynamic from "next/dynamic";

import { appConfig } from "@/config/app.config";
import { ModuleDisabled } from "@/modules/module-disabled";

const MapDemo = dynamic(() => import("@/modules/map").then((m) => m.MapDemo), {
  ssr: false,
  loading: () => <p className="text-sm text-muted-foreground">Loading map…</p>,
});

export default function MapExamplePage() {
  if (!appConfig.features.map) return <ModuleDisabled feature="map" />;
  return <MapDemo />;
}
