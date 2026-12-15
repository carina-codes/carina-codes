import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/jetbrains-mono/300.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";
import Header from "@/components/Header";
import { initScript } from "@/lib/settings";

export const metadata: Metadata = {
  title: { default: "Carina Rivera | Software Engineer, Applied & Enterprise AI", template: "%s | Carina Rivera" },
  description:
    "Senior software engineer focused on forward deployed, applied AI and enterprise AI roles. I build full-stack applications, integrations and AI systems for real business problems.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initScript }} />
      </head>
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
