import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { WipDisclaimer } from "@/components/wip-disclaimer";

export const metadata: Metadata = {
  title: "Rafimh Porto",
  description: "Personal website of Rafimh Porto",
};

interface RootLayoutProps {
  readonly children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
      <html lang="en" suppressHydrationWarning>
        <head />
        <body>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
            <WipDisclaimer />
          </ThemeProvider>
        </body>
      </html>
  )
}