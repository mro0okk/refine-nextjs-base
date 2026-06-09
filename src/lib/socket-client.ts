/**
 * Thin wrapper over the native WebSocket (0 deps) with auto-reconnect (§G).
 * CUSTOMIZE: to use socket.io instead, install `socket.io-client` and swap the impl
 * (see modules/websocket/README.md).
 */
export interface SocketClientOptions {
  onMessage?: (data: string) => void;
  onOpen?: () => void;
  onClose?: () => void;
  onError?: (event: Event) => void;
  reconnect?: boolean;
}

export interface SocketClient {
  send: (data: string) => void;
  close: () => void;
}

export function createSocketClient(
  url: string,
  options: SocketClientOptions = {},
): SocketClient {
  const { onMessage, onOpen, onClose, onError, reconnect = true } = options;
  let ws: WebSocket | null = null;
  let closedByUser = false;
  let attempts = 0;

  const connect = () => {
    ws = new WebSocket(url);
    ws.onopen = () => {
      attempts = 0;
      onOpen?.();
    };
    ws.onmessage = (event) =>
      onMessage?.(
        typeof event.data === "string" ? event.data : String(event.data),
      );
    ws.onerror = (event) => onError?.(event);
    ws.onclose = () => {
      onClose?.();
      if (reconnect && !closedByUser) {
        attempts += 1;
        setTimeout(connect, Math.min(1000 * attempts, 5000));
      }
    };
  };

  connect();

  return {
    send: (data) => {
      if (ws?.readyState === WebSocket.OPEN) ws.send(data);
    },
    close: () => {
      closedByUser = true;
      ws?.close();
    },
  };
}
