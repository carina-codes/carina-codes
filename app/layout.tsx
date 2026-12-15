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
  title: { default: "Carina Rivera | Senior Software Engineer", template: "%s | Carina Rivera" },
  description:
    "Senior software engineer building full-stack applications, integrations and enterprise AI systems.",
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
