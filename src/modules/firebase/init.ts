import { env } from "@/env";
import { optionalImport } from "@/lib/optional-import";

export const firebaseConfig = {
  apiKey: env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  appId: env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

export const isFirebaseConfigured = () =>
  Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);

/** Lazily init firebase only if the optional `firebase` dep is installed. */
export async function getFirebaseApp(): Promise<unknown> {
  const fb = await optionalImport<{
    getApps: () => unknown[];
    getApp: () => unknown;
    initializeApp: (config: typeof firebaseConfig) => unknown;
  }>("firebase/app");
  return fb.getApps().length ? fb.getApp() : fb.initializeApp(firebaseConfig);
}
