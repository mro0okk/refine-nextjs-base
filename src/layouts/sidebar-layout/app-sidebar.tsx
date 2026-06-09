"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { appConfig } from "@/config/app.config";
import { navigation } from "@/config/navigation";
import { useDictionary } from "@/i18n/dictionary-provider";

export function AppSidebar() {
  const pathname = usePathname();
  const [dict, lang] = useDictionary();

  const items = navigation.filter(
    (item) => !item.feature || appConfig.features[item.feature],
  );

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <Link
          href={`/${lang}/dashboard`}
          className="flex h-10 items-center gap-2 px-2 font-semibold"
        >
          <span className="grid size-7 shrink-0 place-items-center rounded-md bg-primary text-primary-foreground text-xs">
            {appConfig.brandName.slice(0, 1)}
          </span>
          <span className="truncate group-data-[collapsible=icon]:hidden">
            {appConfig.brandName}
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => {
                const href = `/${lang}${item.href}`;
                const active =
                  pathname === href || pathname.startsWith(`${href}/`);
                const Icon = item.icon;
                const label = dict.nav[item.key as keyof typeof dict.nav];
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton asChild isActive={active} tooltip={label}>
                      <Link href={href}>
                        <Icon />
                        <span>{label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarRail />
    </Sidebar>
  );
}
