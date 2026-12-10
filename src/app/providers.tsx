"use client";

import { LanguageProvider } from "@/components/Header";
import { ThemeProvider } from "next-themes";
import { Toaster } from "@/components/ui/sonner";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" enableSystem={false} defaultTheme="light">
      <LanguageProvider>
        {children}
        <Toaster
          richColors
          position="top-center"
          closeButton
          duration={5000}
          toastOptions={{
            className: "z-[100]",
          }}
          style={{ zIndex: 100 }}
        />
      </LanguageProvider>
    </ThemeProvider>
  );
}
