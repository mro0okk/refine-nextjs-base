"use client";

import { useGetIdentity } from "@refinedev/core";
import { Settings } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { ButtonLogout } from "@/components/button-logout";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { useIsMobile } from "@/hooks/use-mobile";
import { useDictionary } from "@/i18n/dictionary-provider";
import type { IUser } from "@/types/auth.type";
import { LanguageSwitcher } from "./language-switcher";
import { PaletteSwitcher } from "./palette-switcher";
import { ThemeToggle } from "./theme-toggle";
import { VersionInfo } from "./version-info";

function initials(name?: string) {
  if (!name) return "U";
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function Panel() {
  const { data: user } = useGetIdentity<IUser>();
  const [dict, lang] = useDictionary();

  return (
    <div className="flex w-64 flex-col gap-3">
      <div className="flex items-center gap-3">
        <Avatar className="size-9">
          <AvatarImage src={user?.avatar} alt={user?.name} />
          <AvatarFallback>{initials(user?.name)}</AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{user?.name ?? "—"}</p>
          <p className="truncate text-xs text-muted-foreground">
            {user?.email}
          </p>
        </div>
      </div>

      <Separator />

      <div className="flex items-center justify-between gap-2">
        <span className="text-sm text-muted-foreground">
          {dict.common.language}
        </span>
        <div className="w-32">
          <LanguageSwitcher />
        </div>
      </div>

      <div className="flex items-center justify-between gap-2">
        <span className="text-sm text-muted-foreground">
          {dict.common.palette}
        </span>
        <PaletteSwitcher />
      </div>

      <ThemeToggle />

      <Separator />

      <Button asChild variant="ghost" className="w-full justify-start gap-2">
        <Link href={`/${lang}/settings`}>
          <Settings className="size-4" />
          {dict.common.settings}
        </Link>
      </Button>
      <ButtonLogout />

      <Separator />
      <VersionInfo />
    </div>
  );
}

export function UserMenu() {
  const isMobile = useIsMobile();
  const { data: user } = useGetIdentity<IUser>();

  const trigger: ReactNode = (
    <button type="button" className="rounded-full outline-none">
      <Avatar className="size-8">
        <AvatarImage src={user?.avatar} alt={user?.name} />
        <AvatarFallback>{initials(user?.name)}</AvatarFallback>
      </Avatar>
    </button>
  );

  if (isMobile) {
    return (
      <Popover>
        <PopoverTrigger asChild>{trigger}</PopoverTrigger>
        <PopoverContent align="end" className="w-auto">
          <Panel />
        </PopoverContent>
      </Popover>
    );
  }

  return (
    <HoverCard openDelay={120} closeDelay={120}>
      <HoverCardTrigger asChild>{trigger}</HoverCardTrigger>
      <HoverCardContent align="end" className="w-auto">
        <Panel />
      </HoverCardContent>
    </HoverCard>
  );
}
