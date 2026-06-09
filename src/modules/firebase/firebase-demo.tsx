"use client";

import { useEffect, useState } from "react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { optionalImport } from "@/lib/optional-import";
import { isFirebaseConfigured } from "./init";

export function FirebaseDemo() {
  const [depInstalled, setDepInstalled] = useState<boolean | null>(null);
  const configured = isFirebaseConfigured();

  useEffect(() => {
    optionalImport("firebase/app")
      .then(() => setDepInstalled(true))
      .catch(() => setDepInstalled(false));
  }, []);

  return (
    <Card className="max-w-lg">
      <CardHeader>
        <CardTitle>Firebase</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        <p>
          SDK installed:{" "}
          <span className="font-medium">
            {depInstalled === null ? "checking…" : depInstalled ? "yes" : "no"}
          </span>
        </p>
        <p>
          Configured (env):{" "}
          <span className="font-medium">{configured ? "yes" : "no"}</span>
        </p>
        {!depInstalled && (
          <p className="text-muted-foreground">
            Install <code className="rounded bg-muted px-1">npm i firebase</code>{" "}
            and set <code>NEXT_PUBLIC_FIREBASE_*</code> in <code>.env</code>, then
            follow <code>modules/firebase/README.md</code>.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
