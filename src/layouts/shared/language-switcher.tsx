"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { type Locale, localeLabels, locales } from "@/i18n/config";
import { useDictionary } from "@/i18n/dictionary-provider";

export function LanguageSwitcher() {
  const [, currentLang, onChangeLanguage] = useDictionary();

  return (
    <Select
      value={currentLang}
      onValueChange={(value) => onChangeLanguage(value as Locale)}
    >
      <SelectTrigger className="h-8 w-full" size="sm">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {locales.map((locale) => (
          <SelectItem key={locale} value={locale}>
            {localeLabels[locale]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
