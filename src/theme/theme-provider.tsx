"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ComponentProps } from "react";

/**
 * theme/theme-provider.tsx (§C) — next-themes manages only light/dark via the `.dark` class.
 * The palette axis is an independent `data-palette` attribute handled by palette-switcher +
 * the anti-FOUC script in the root layout, so the two never conflict.
 */
export function ThemeProvider({
  children,
  ...props
}: ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      {...props}
    >
      {children}
    </NextThemesProvider>
  );
}
