"use client";

import { useLogout } from "@refinedev/core";
import { LogOut } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useDictionary } from "@/i18n/dictionary-provider";
import { cn } from "@/lib/utils";

export function ButtonLogout({ className }: { className?: string }) {
  const { mutate: logout } = useLogout();
  const [dict] = useDictionary();

  return (
    <Button
      variant="ghost"
      className={cn("w-full justify-start gap-2", className)}
      onClick={() => logout()}
    >
      <LogOut className="size-4" />
      {dict.common.logout}
    </Button>
  );
}
