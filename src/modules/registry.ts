import { appConfig } from "@/config/app.config";

/**
 * Lazy module registry (§G). Each `load` is a dynamic import so a disabled module's
 * code (and its heavy deps) never enters the default bundle.
 */
export const moduleRegistry = {
  map: { enabled: appConfig.features.map, load: () => import("./map") },
  camera: { enabled: appConfig.features.camera, load: () => import("./camera") },
  firebase: { enabled: appConfig.features.firebase, load: () => import("./firebase") },
  websocket: { enabled: appConfig.features.websocket, load: () => import("./websocket") },
  crypto: { enabled: appConfig.features.crypto, load: () => import("./crypto") },
  markdown: { enabled: appConfig.features.markdown, load: () => import("./markdown") },
  offlineSync: {
    enabled: appConfig.features.offlineSync,
    load: () => import("./offline-sync"),
  },
} as const;

export type ModuleKey = keyof typeof moduleRegistry;
