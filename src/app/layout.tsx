import type { Metadata } from "next";
import { Suspense } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SignAvatarProvider } from "@/components/sign-avatar-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "ALMA, ELMA & Aetheris",
    template: "%s · ALMA, ELMA & Aetheris",
  },
  description:
    "Proof-backed hub for basin early warning, civic flood accountability, and multi-source verification, with sign language avatars for emergency access.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full">
      <body className="flex min-h-full flex-col">
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <SignAvatarProvider>
          <Suspense fallback={<div className="h-14 border-b border-line bg-paper" />}>
            <SiteHeader />
          </Suspense>
          <main id="content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </SignAvatarProvider>
      </body>
    </html>
  );
}
