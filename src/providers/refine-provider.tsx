"use client";

import { Refine } from "@refinedev/core";
import { RefineKbar, RefineKbarProvider } from "@refinedev/kbar";
import routerProvider from "@refinedev/nextjs-router";
import type { ReactNode } from "react";

import { accessControlProvider } from "@/providers/access-control-provider";
import { authProviderClient } from "@/providers/auth-provider/auth-provider.client";
import { dataProvider } from "@/providers/data-provider";
import { DevtoolsProvider } from "@/providers/devtools";

/**
 * Central Refine provider chain (moved out of the root layout).
 * CUSTOMIZE: register Refine resources in the `resources` array.
 */
export function RefineProvider({ children }: { children: ReactNode }) {
  return (
    <RefineKbarProvider>
      <DevtoolsProvider>
        <Refine
          routerProvider={routerProvider}
          dataProvider={dataProvider}
          authProvider={authProviderClient}
          accessControlProvider={accessControlProvider}
          resources={[
            // CUSTOMIZE: e.g. { name: "posts", list: "/posts", show: "/posts/show/:id" }
          ]}
          options={{
            syncWithLocation: true,
            warnWhenUnsavedChanges: true,
            disableTelemetry: true,
            projectId: "tEOmhR-vQSOnG-TG6Ia2",
          }}
        >
          {children}
          <RefineKbar />
        </Refine>
      </DevtoolsProvider>
    </RefineKbarProvider>
  );
}
