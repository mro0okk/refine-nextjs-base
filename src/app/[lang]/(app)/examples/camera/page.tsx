"use client";

import dynamic from "next/dynamic";

import { appConfig } from "@/config/app.config";
import { ModuleDisabled } from "@/modules/module-disabled";

const CameraDemo = dynamic(
  () => import("@/modules/camera").then((m) => m.CameraDemo),
  { ssr: false, loading: () => <p className="text-sm text-muted-foreground">Loading…</p> },
);

export default function CameraExamplePage() {
  if (!appConfig.features.camera) return <ModuleDisabled feature="camera" />;
  return <CameraDemo />;
}
