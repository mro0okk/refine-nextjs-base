"use client";

import dynamic from "next/dynamic";

import { appConfig } from "@/config/app.config";
import { ModuleDisabled } from "@/modules/module-disabled";

const FirebaseDemo = dynamic(
  () => import("@/modules/firebase").then((m) => m.FirebaseDemo),
  { ssr: false, loading: () => <p className="text-sm text-muted-foreground">Loading…</p> },
);

export default function FirebaseExamplePage() {
  if (!appConfig.features.firebase)
    return <ModuleDisabled feature="firebase" installHint="npm i firebase" />;
  return <FirebaseDemo />;
}
