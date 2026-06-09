import Link from "next/link";

import { Button } from "@/components/ui/button";
import { type Locale, defaultLocale, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(isLocale(lang) ? (lang as Locale) : defaultLocale);

  return (
    <main className="grid min-h-svh place-items-center p-6">
      <div className="flex max-w-xl flex-col items-center gap-6 text-center">
        <h1 className="text-fluid-xl font-bold">{dict.common.appName}</h1>
        <p className="text-muted-foreground">{dict.dashboard.subtitle}</p>
        <Button asChild>
          <Link href={`/${lang}/login`}>{dict.auth.login}</Link>
        </Button>
      </div>
    </main>
  );
}
