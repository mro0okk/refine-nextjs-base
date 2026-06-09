"use client";

import Cookies from "js-cookie";
import { useEffect, useState } from "react";

import { COOKIE_KEYS, STORAGE_KEYS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { type PaletteId, isPaletteId, palettes } from "@/theme/palettes";

/** Writes data-palette on <html> + persists to localStorage and a cookie (read by the FOUC script). */
export function PaletteSwitcher() {
  const [active, setActive] = useState<PaletteId>("default");

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-palette");
    if (current && isPaletteId(current)) setActive(current);
  }, []);

  const apply = (id: PaletteId) => {
    document.documentElement.setAttribute("data-palette", id);
    localStorage.setItem(STORAGE_KEYS.palette, id);
    Cookies.set(COOKIE_KEYS.palette, id, { path: "/" });
    setActive(id);
  };

  return (
    <div className="flex items-center gap-2">
      {palettes.map((palette) => (
        <button
          key={palette.id}
          type="button"
          aria-label={palette.label}
          title={palette.label}
          onClick={() => apply(palette.id)}
          className={cn(
            "size-5 rounded-full border border-border transition",
            active === palette.id &&
              "ring-2 ring-ring ring-offset-2 ring-offset-background",
          )}
          style={{ backgroundColor: palette.swatch }}
        />
      ))}
    </div>
  );
}
