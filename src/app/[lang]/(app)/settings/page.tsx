"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { appConfig } from "@/config/app.config";
import { useDictionary } from "@/i18n/dictionary-provider";
import { PaletteSwitcher } from "@/layouts/shared/palette-switcher";
import { ThemeToggle } from "@/layouts/shared/theme-toggle";

export default function SettingsPage() {
  const [dict] = useDictionary();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-fluid-lg font-semibold">{dict.settings.title}</h1>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>{dict.settings.appearance}</CardTitle>
            <CardDescription>{dict.common.theme}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                {dict.common.palette}
              </span>
              <PaletteSwitcher />
            </div>
            <ThemeToggle />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{dict.settings.general}</CardTitle>
            <CardDescription>{appConfig.brandName}</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            {dict.common.version} {appConfig.version}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
