import type { Viewport } from "next";
import type { ReactNode } from "react";
import { HomeDocument } from "@/components/home/HomeDocument";

export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark" };

export default function Layout({ children }: { children: ReactNode }) {
  return <HomeDocument locale="pt-br">{children}</HomeDocument>;
}
