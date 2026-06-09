"use client";

import { appConfig } from "@/config/app.config";
import { useDictionary } from "@/i18n/dictionary-provider";

export function VersionInfo() {
  const [dict] = useDictionary();
  return (
    <p className="text-xs text-muted-foreground">
      {dict.common.version} {appConfig.version}
    </p>
  );
}
