import { NextResponse, type NextRequest } from "next/server";

import { defaultLocale, isLocale, locales } from "@/i18n/config";

/** Route prefixes (after /[lang]) that require auth — keep in sync with the (app) group. */
const APP_PREFIXES = ["/dashboard", "/examples", "/settings"];

function resolveLocale(request: NextRequest): string {
  const cookieLang = request.cookies.get("lang")?.value;
  if (cookieLang && isLocale(cookieLang)) return cookieLang;

  const header = request.headers.get("accept-language");
  if (header) {
    const preferred = header.split(",")[0]?.split("-")[0]?.trim();
    if (preferred && isLocale(preferred)) return preferred;
  }
  return defaultLocale;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasLocale = locales.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`),
  );

  // 1) Enforce a locale prefix on every page URL.
  if (!hasLocale) {
    const locale = resolveLocale(request);
    const url = request.nextUrl.clone();
    url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
    const res = NextResponse.redirect(url);
    res.cookies.set("lang", locale, { path: "/" });
    return res;
  }

  const locale = pathname.split("/")[1] ?? defaultLocale;
  const rest = "/" + pathname.split("/").slice(2).join("/");

  const res = NextResponse.next();
  // Mirror the URL locale into a cookie so the axios singleton can read x-language (§E).
  res.cookies.set("lang", locale, { path: "/" });

  // 2) Edge-level guard for the (app) group: no `auth` cookie -> bounce to /login.
  const isAppRoute = APP_PREFIXES.some(
    (p) => rest === p || rest.startsWith(`${p}/`),
  );
  const isAuthed = request.cookies.get("auth")?.value === "true";
  if (isAppRoute && !isAuthed) {
    const url = request.nextUrl.clone();
    url.pathname = `/${locale}/login`;
    return NextResponse.redirect(url);
  }

  return res;
}

export const config = {
  // run on everything except next internals, api routes, and files with an extension
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
