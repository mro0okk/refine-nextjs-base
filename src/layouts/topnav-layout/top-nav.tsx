"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { appConfig } from "@/config/app.config";
import { navigation } from "@/config/navigation";
import { useDictionary } from "@/i18n/dictionary-provider";
import { UserMenu } from "@/layouts/shared/user-menu";
import { cn } from "@/lib/utils";

export function TopNav() {
  const pathname = usePathname();
  const [dict, lang] = useDictionary();

  const items = navigation.filter(
    (item) => !item.feature || appConfig.features[item.feature],
  );

  const links = items.map((item) => {
    const href = `/${lang}${item.href}`;
    const active = pathname === href || pathname.startsWith(`${href}/`);
    return (
      <Link
        key={item.href}
        href={href}
        className={cn(
          "rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent hover:text-accent-foreground",
          active
            ? "bg-accent font-medium text-accent-foreground"
            : "text-muted-foreground",
        )}
      >
        {dict.nav[item.key as keyof typeof dict.nav]}
      </Link>
    );
  });

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b bg-background px-4">
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="size-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-64">
          <SheetHeader>
            <SheetTitle>{appConfig.brandName}</SheetTitle>
          </SheetHeader>
          <nav className="flex flex-col gap-1 px-2">{links}</nav>
        </SheetContent>
      </Sheet>

      <Link
        href={`/${lang}/dashboard`}
        className="flex items-center gap-2 font-semibold"
      >
        <span className="grid size-7 place-items-center rounded-md bg-primary text-primary-foreground text-xs">
          {appConfig.brandName.slice(0, 1)}
        </span>
        <span className="hidden sm:inline">{appConfig.brandName}</span>
      </Link>

      <nav className="hidden items-center gap-1 md:flex">{links}</nav>

      <div className="flex-1" />
      <UserMenu />
    </header>
  );
}
