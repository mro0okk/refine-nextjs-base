import { Inter } from "next/font/google";

/** Base sans font with Vietnamese subset. CUSTOMIZE: swap the family per project. */
export const fontSans = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-sans",
  display: "swap",
});
