"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/** Minimal markdown -> HTML for the preview (demo only). */
function toHtml(md: string): string {
  return escapeHtml(md)
    .replace(/^### (.*)$/gm, "<h3>$1</h3>")
    .replace(/^## (.*)$/gm, "<h2>$1</h2>")
    .replace(/^# (.*)$/gm, "<h1>$1</h1>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(
      /\[(.+?)\]\((https?:\/\/[^\s)]+)\)/g,
      '<a href="$2" target="_blank" rel="noreferrer">$1</a>',
    )
    .replace(/^- (.*)$/gm, "<li>$1</li>")
    .replace(/(<li>[\s\S]*?<\/li>)/g, "<ul>$1</ul>")
    .replace(/\n{2,}/g, "<br/><br/>");
}

const TOOLBAR = [
  { label: "B", wrap: "**" },
  { label: "I", wrap: "*" },
  { label: "H1", prefix: "# " },
  { label: "• List", prefix: "- " },
] as const;

export function MarkdownEditor() {
  const [md, setMd] = useState("# Hello\n\nType **markdown** here.\n\n- item one\n- item two");

  const apply = (item: (typeof TOOLBAR)[number]) => {
    if ("wrap" in item) setMd((v) => `${v}${item.wrap}text${item.wrap}`);
    else setMd((v) => `${v}\n${item.prefix}text`);
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        {TOOLBAR.map((item) => (
          <Button
            key={item.label}
            size="sm"
            variant="outline"
            onClick={() => apply(item)}
          >
            {item.label}
          </Button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <textarea
          value={md}
          onChange={(e) => setMd(e.target.value)}
          className="min-h-72 w-full rounded-lg border bg-transparent p-3 font-mono text-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
        />
        <div
          className="min-h-72 space-y-2 overflow-auto rounded-lg border p-4 text-sm [&_a]:text-primary [&_a]:underline [&_h1]:text-xl [&_h1]:font-bold [&_h2]:text-lg [&_h2]:font-semibold [&_ul]:list-disc [&_ul]:pl-5"
          dangerouslySetInnerHTML={{ __html: toHtml(md) }}
        />
      </div>
      {/* CUSTOMIZE: replace this stub with TipTap (see README) for a rich editor. */}
    </div>
  );
}
