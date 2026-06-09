"use client";

import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { env } from "@/env";
import {
  type SocketClient,
  createSocketClient,
} from "@/lib/socket-client";

export function WebSocketDemo() {
  const [connected, setConnected] = useState(false);
  const [log, setLog] = useState<string[]>([]);
  const [message, setMessage] = useState("hello");
  const clientRef = useRef<SocketClient | null>(null);

  const append = (line: string) => setLog((prev) => [...prev.slice(-50), line]);

  const connect = () => {
    if (clientRef.current) return;
    clientRef.current = createSocketClient(env.NEXT_PUBLIC_WS_URL, {
      onOpen: () => {
        setConnected(true);
        append("● connected");
      },
      onClose: () => {
        setConnected(false);
        append("○ disconnected");
      },
      onMessage: (data) => append(`← ${data}`),
      onError: () => append("⚠ error"),
    });
  };

  const disconnect = () => {
    clientRef.current?.close();
    clientRef.current = null;
    setConnected(false);
  };

  const send = () => {
    clientRef.current?.send(message);
    append(`→ ${message}`);
  };

  useEffect(() => () => clientRef.current?.close(), []);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button onClick={connect} disabled={connected}>
          Connect
        </Button>
        <Button onClick={disconnect} variant="secondary" disabled={!connected}>
          Disconnect
        </Button>
        <span className="text-sm text-muted-foreground">
          {connected ? "connected" : "idle"} · {env.NEXT_PUBLIC_WS_URL}
        </span>
      </div>

      <div className="flex gap-2">
        <Input value={message} onChange={(e) => setMessage(e.target.value)} />
        <Button onClick={send} disabled={!connected}>
          Send
        </Button>
      </div>

      <pre className="h-64 overflow-auto rounded-lg border bg-muted/40 p-3 text-xs">
        {log.join("\n") || "No messages yet."}
      </pre>
    </div>
  );
}
