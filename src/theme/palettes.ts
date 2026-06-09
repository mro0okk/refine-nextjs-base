/**
 * theme/palettes.ts — registry for the palette switcher (§C).
 * To add a palette: add a CSS block in theme/tokens.css, then one entry here.
 * `swatch` is the dot shown in the switcher.
 */
export const palettes = [
  { id: "default", label: "Default", swatch: "oklch(0.205 0 0)" },
  { id: "ocean", label: "Ocean", swatch: "oklch(0.55 0.13 233)" },
  { id: "violet", label: "Violet", swatch: "oklch(0.55 0.2 295)" },
] as const;

export type PaletteId = (typeof palettes)[number]["id"];

export const paletteIds = palettes.map((p) => p.id) as PaletteId[];

export function isPaletteId(value: string): value is PaletteId {
  return (paletteIds as string[]).includes(value);
}
