/**
 * config/app.config.ts — the single knob each new project flips (§B).
 * CUSTOMIZE: brand, version, layout variant, default palette, and which demo modules are on.
 */
import type { PaletteId } from "@/theme/palettes";

export type LayoutVariant = "sidebar" | "topnav";

export type FeatureKey =
  | "map"
  | "camera"
  | "firebase"
  | "websocket"
  | "crypto"
  | "markdown"
  | "offlineSync";

export interface AppConfig {
  brandName: string;
  version: string;
  /** Switches the whole admin shell between the two layouts (§B). */
  layout: LayoutVariant;
  defaultPalette: PaletteId;
  /** Gate demo modules — drives both routing and nav visibility (§G). */
  features: Record<FeatureKey, boolean>;
}

export const appConfig: AppConfig = {
  brandName: "Admin Base",
  version: "0.1.0",
  layout: "sidebar",
  defaultPalette: "default",
  features: {
    map: false,
    camera: false,
    firebase: false,
    websocket: false,
    crypto: false,
    markdown: false,
    offlineSync: false,
  },
};
