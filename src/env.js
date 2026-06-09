/**
 * src/env.js — central env access. Default install only needs NEXT_PUBLIC_API_URL;
 * the firebase/socket vars are optional and only read by their (off-by-default) modules.
 * CUSTOMIZE: point NEXT_PUBLIC_API_URL at your backend (see .env.example).
 */
export const env = {
  NEXT_PUBLIC_API_URL:
    process.env.NEXT_PUBLIC_API_URL ?? "https://api.fake-rest.refine.dev",

  // optional — websocket module
  NEXT_PUBLIC_WS_URL: process.env.NEXT_PUBLIC_WS_URL ?? "wss://ws.postman-echo.com/raw",

  // optional — firebase module
  NEXT_PUBLIC_FIREBASE_API_KEY: process.env.NEXT_PUBLIC_FIREBASE_API_KEY ?? "",
  NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN:
    process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ?? "",
  NEXT_PUBLIC_FIREBASE_PROJECT_ID:
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ?? "",
  NEXT_PUBLIC_FIREBASE_APP_ID: process.env.NEXT_PUBLIC_FIREBASE_APP_ID ?? "",
};
