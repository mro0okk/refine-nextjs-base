# websocket module

Native `WebSocket` wrapper (`src/lib/socket-client.ts`, 0 deps) with auto-reconnect.
The demo connects to an echo server (`NEXT_PUBLIC_WS_URL`, default Postman echo).

- Enable: `features.websocket = true`.
- Route: `/[lang]/examples/websocket`.

## Switching to socket.io (optional)

```bash
npm i socket.io-client
```

Then replace `createSocketClient` with a socket.io client in `socket-client.ts`.
