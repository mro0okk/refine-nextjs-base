# markdown module

Ships a **0-dep** markdown textarea + live HTML preview so the demo runs out of the box.

- Enable: `features.markdown = true`.
- Route: `/[lang]/examples/markdown`.

## Upgrade to TipTap (optional)

TipTap is an **optional** dependency:

```bash
npm i @tiptap/react @tiptap/starter-kit @tiptap/pm
```

Then swap `markdown-editor.tsx` for a TipTap editor:

```tsx
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

const editor = useEditor({ extensions: [StarterKit], content: "<p>Hello</p>" });
return <EditorContent editor={editor} />;
```

Add a toolbar (bold/italic/heading/list/link) wired to `editor.chain().focus()...run()`.
