import { notFound } from "next/navigation";
import { Suspense } from "react";

import { Toaster } from "@/components/ui/sonner";
import { type Locale, isLocale, locales } from "@/i18n/config";
import { DictionaryProvider } from "@/i18n/dictionary-provider";
import { getDictionary } from "@/i18n/get-dictionary";
import { RefineProvider } from "@/providers/refine-provider";
import { ThemeProvider } from "@/theme/theme-provider";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const dictionary = await getDictionary(lang as Locale);

  return (
    <ThemeProvider>
      <DictionaryProvider dictionary={dictionary} lang={lang as Locale}>
        <Suspense>
          <RefineProvider>{children}</RefineProvider>
        </Suspense>
        <Toaster richColors position="top-right" />
      </DictionaryProvider>
    </ThemeProvider>
  );
}
