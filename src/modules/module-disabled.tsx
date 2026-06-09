"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { FeatureKey } from "@/config/app.config";

/** Shown by an example route when its feature flag is off (§G). */
export function ModuleDisabled({
  feature,
  installHint,
}: {
  feature: FeatureKey;
  installHint?: string;
}) {
  return (
    <Card className="max-w-lg">
      <CardHeader>
        <CardTitle>Module “{feature}” is disabled</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 text-sm text-muted-foreground">
        <p>
          Enable it in <code>src/config/app.config.ts</code> →{" "}
          <code>features.{feature} = true</code>.
        </p>
        {installHint && (
          <p>
            Then install its optional dependency:{" "}
            <code className="rounded bg-muted px-1 py-0.5">{installHint}</code>
          </p>
        )}
      </CardContent>
    </Card>
  );
}
