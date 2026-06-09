# offline-sync module

Local-first **outbox** pattern. Ships a **0-dep** localStorage-backed stub so the demo
runs out of the box: write goes in immediately as `pending`, then `Sync` flushes to
`synced` (last-write-wins by `updatedAt`).

- Enable: `features.offlineSync = true`.
- Route: `/[lang]/examples/offline-sync`.

## Upgrade to Dexie / IndexedDB (optional)

```bash
npm i dexie
```

Replace the localStorage read/write in `use-offline-sync.ts` with Dexie tables:

1. a `notes` table (the local-first records),
2. an `outbox` table of queued mutations,
3. a worker that flushes the outbox on `online` / interval / manual, applies the
   response, marks rows `synced`, and pulls server changes via `?updatedSince=`.
