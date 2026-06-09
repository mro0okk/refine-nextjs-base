"use client";

import { useGetIdentity } from "@refinedev/core";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useDictionary } from "@/i18n/dictionary-provider";
import type { IUser } from "@/types/auth.type";

export default function DashboardPage() {
  const [dict] = useDictionary();
  const { data: user } = useGetIdentity<IUser>();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-fluid-lg font-semibold">{dict.dashboard.title}</h1>
        <p className="text-muted-foreground">
          {dict.dashboard.welcome}
          {user?.name ? `, ${user.name}` : ""}.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <Card key={i}>
            <CardHeader>
              <CardTitle>Card {i}</CardTitle>
              <CardDescription>{dict.dashboard.subtitle}</CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              {/* CUSTOMIZE: replace with real widgets. */}
              {dict.common.comingSoon}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
