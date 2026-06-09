import { redirect } from "next/navigation";

import { authProviderServer } from "@/providers/auth-provider/auth-provider.server";

/** Public area: a logged-in user is sent straight to the dashboard (§E). */
export default async function PublicLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const { authenticated } = await authProviderServer.check();
  if (authenticated) redirect(`/${lang}/dashboard`);
  return <>{children}</>;
}
