/**
 * config/navigation.ts — one menu shared by both layouts (§B).
 * `key` indexes dictionary.nav.*; `feature` gates an item behind a module flag (§G).
 */
import {
  Camera,
  Code2,
  Database,
  FileText,
  LayoutDashboard,
  type LucideIcon,
  Map,
  Radio,
  Settings,
  ShieldCheck,
} from "lucide-react";

import type { FeatureKey } from "@/config/app.config";

export interface NavItem {
  /** dictionary key under `nav` */
  key: string;
  /** path relative to /[lang], e.g. "/dashboard" */
  href: string;
  icon: LucideIcon;
  /** when set, item only shows if appConfig.features[feature] is true */
  feature?: FeatureKey;
}

export const navigation: NavItem[] = [
  { key: "dashboard", href: "/dashboard", icon: LayoutDashboard },
  { key: "map", href: "/examples/map", icon: Map, feature: "map" },
  { key: "camera", href: "/examples/camera", icon: Camera, feature: "camera" },
  { key: "websocket", href: "/examples/websocket", icon: Radio, feature: "websocket" },
  { key: "markdown", href: "/examples/markdown", icon: FileText, feature: "markdown" },
  { key: "crypto", href: "/examples/crypto", icon: ShieldCheck, feature: "crypto" },
  { key: "firebase", href: "/examples/firebase", icon: Code2, feature: "firebase" },
  {
    key: "offlineSync",
    href: "/examples/offline-sync",
    icon: Database,
    feature: "offlineSync",
  },
  { key: "settings", href: "/settings", icon: Settings },
];
