"use client";

import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useOfflineSync } from "./use-offline-sync";

export function OfflineSyncDemo() {
  const { notes, add, sync, syncing, online, pendingCount } = useOfflineSync();
  const [text, setText] = useState("");

  const onAdd = () => {
    if (!text.trim()) return;
    add(text.trim());
    setText("");
  };

  return (
    <div className="flex max-w-xl flex-col gap-4">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <span
          className={`size-2 rounded-full ${online ? "bg-emerald-500" : "bg-amber-500"}`}
        />
        {online ? "online" : "offline"} · {pendingCount} pending
      </div>

      <div className="flex gap-2">
        <Input
          value={text}
          placeholder="New note…"
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onAdd()}
        />
        <Button onClick={onAdd}>Add</Button>
        <Button onClick={sync} variant="secondary" disabled={syncing}>
          {syncing ? "Syncing…" : "Sync"}
        </Button>
      </div>

      <ul className="divide-y rounded-lg border">
        {notes.length === 0 && (
          <li className="p-3 text-sm text-muted-foreground">No notes yet.</li>
        )}
        {notes.map((note) => (
          <li
            key={note.id}
            className="flex items-center justify-between gap-2 p-3 text-sm"
          >
            <span className="truncate">{note.text}</span>
            <Badge variant={note.status === "synced" ? "secondary" : "outline"}>
              {note.status}
            </Badge>
          </li>
        ))}
      </ul>
      <p className="text-xs text-muted-foreground">
        Tip: go offline (devtools), add notes, come back online, then Sync.
      </p>
    </div>
  );
}
