# Enabling Ant Design + @refinedev/antd

The base uses **shadcn/ui** by default. To add Ant Design as an option:

## 1. Install (optional deps)

```bash
npm i antd @refinedev/antd
```

## 2. Wire the notification provider + ConfigProvider

In `src/providers/refine-provider.tsx`:

```tsx
import { ConfigProvider, App as AntdApp } from "antd";
import { useNotificationProvider } from "@refinedev/antd";
import "@refinedev/antd/dist/reset.css";

export function RefineProvider({ children }) {
  return (
    <ConfigProvider theme={{ token: { colorPrimary: "#000" } }}>
      <AntdApp>
        {/* ...RefineKbarProvider / DevtoolsProvider... */}
        <Refine
          notificationProvider={useNotificationProvider}
          /* ...existing props... */
        >
          {children}
        </Refine>
      </AntdApp>
    </ConfigProvider>
  );
}
```

## 3. Sync the theme (optional)

Map the CSS tokens from `theme/tokens.css` to antd's `ConfigProvider` `theme.token` so
both UI kits share one palette. Toggle dark via antd's `theme.darkAlgorithm` keyed off
`next-themes`' resolved theme.

## Notes

- Keep antd **out** of the default install — it is a `peerDependency` marked optional.
- You can use antd and shadcn side by side, but pick one as the primary to avoid clashes.
