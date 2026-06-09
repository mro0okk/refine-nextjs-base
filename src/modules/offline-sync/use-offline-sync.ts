"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Local-first outbox stub (§G). Backed by localStorage so the demo runs with 0 deps.
 * CUSTOMIZE: swap the read/write + sync for Dexie/IndexedDB (see README) and a real
 * `?updatedSince=` pull. Conflict policy here is last-write-wins by `updatedAt`.
 */
export interface Note {
  id: string;
  text: string;
  status: "pending" | "synced";
  updatedAt: number;
}

const KEY = "offline-notes";

function read(): Note[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]") as Note[];
  } catch {
    return [];
  }
}

function write(notes: Note[]) {
  localStorage.setItem(KEY, JSON.stringify(notes));
}

export function useOfflineSync() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [syncing, setSyncing] = useState(false);
  const [online, setOnline] = useState(true);

  useEffect(() => {
    setNotes(read());
    setOnline(navigator.onLine);
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, []);

  const add = useCallback((text: string) => {
    setNotes((prev) => {
      const next: Note[] = [
        ...prev,
        {
          id: crypto.randomUUID(),
          text,
          status: "pending",
          updatedAt: Date.now(),
        },
      ];
      write(next);
      return next;
    });
  }, []);

  // Flush the outbox: pretend to POST pending notes, then mark them synced.
  const sync = useCallback(async () => {
    setSyncing(true);
    await new Promise((r) => setTimeout(r, 600));
    setNotes((prev) => {
      const next = prev.map((n) =>
        n.status === "pending" ? { ...n, status: "synced" as const } : n,
      );
      write(next);
      return next;
    });
    setSyncing(false);
  }, []);

  const pendingCount = notes.filter((n) => n.status === "pending").length;

  return { notes, add, sync, syncing, online, pendingCount };
}
