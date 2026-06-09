# crypto module

Two tabs, **no deps**:

1. **Web Crypto** — `crypto.subtle` SHA-256 digest + AES-GCM encrypt/decrypt round-trip.
2. **Wallet** — connects a browser wallet via `window.ethereum.request({ method: "eth_requestAccounts" })`; shows the address or a "no wallet" state.

- Enable: `features.crypto = true`.
- Route: `/[lang]/examples/crypto` (`ssr: false`).
