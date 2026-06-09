import type { Metadata } from "next";
import { cookies } from "next/headers";

import { appConfig } from "@/config/app.config";
import { siteConfig } from "@/config/site";
import { defaultLocale, isLocale } from "@/i18n/config";
import { fontSans } from "@/lib/fonts";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: { default: siteConfig.title, template: `%s · ${siteConfig.title}` },
  description: siteConfig.description,
  icons: { icon: "/favicon.ico" },
};

// Anti-FOUC: reconcile the palette from localStorage in case it diverges from the cookie (§C).
const paletteScript = `(function(){try{var p=localStorage.getItem('palette');if(p){document.documentElement.setAttribute('data-palette',p);}}catch(e){}})();`;

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // The root layout owns <html>; read cookies (set by middleware/switcher) to render the
  // correct lang + palette on the server so there is no flash.
  const store = await cookies();
  const langCookie = store.get("lang")?.value;
  const lang = langCookie && isLocale(langCookie) ? langCookie : defaultLocale;
  const palette = store.get("palette")?.value ?? appConfig.defaultPalette;

  return (
    <html
      lang={lang}
      data-palette={palette}
      suppressHydrationWarning
      className={fontSans.variable}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: paletteScript }} />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
