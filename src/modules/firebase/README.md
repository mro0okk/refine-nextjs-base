# firebase module

`firebase` is an **optional** dependency (kept out of the default install).

```bash
npm i firebase
```

Set the env vars (see `.env.example`):

```
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
```

- Enable: `features.firebase = true`.
- Route: `/[lang]/examples/firebase`.

`init.ts` lazily loads `firebase/app` via `optionalImport` so the default build stays green.
Once installed, switch to a static import for production:

```ts
import { getApps, getApp, initializeApp } from "firebase/app";
```

Then add Firestore/Auth usage (e.g. `getFirestore`, `getAuth`) in `firebase-demo.tsx`.
