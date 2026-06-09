import { Authenticated } from "@refinedev/core";
import { redirect } from "next/navigation";

import { AppLayout } from "@/layouts/app-layout";
import { authProviderServer } from "@/providers/auth-provider/auth-provider.server";

/** Private area (§B/§E): SSR guard via server check + client <Authenticated> fallback. */
export default async function AppGroupLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const { authenticated } = await authProviderServer.check();
  if (!authenticated) redirect(`/${lang}/login`);

  return (
    <Authenticated key="app" redirectOnFail={`/${lang}/login`}>
      <AppLayout>{children}</AppLayout>
    </Authenticated>
  );
}
