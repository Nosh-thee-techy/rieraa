import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { fontVariables } from "@/app/fonts";
import { MotionRoot } from "@/components/motion";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SignAvatarProvider } from "@/components/sign-avatar-provider";
import { brand } from "@/data/brand";
import { motionBootScript } from "@/lib/motion-boot";
import "./globals.css";

const description =
  "Rieraa is the home of ALMA, ELMA and Aetheris: basin flood early warning, civic flood accountability, and multi-source claim verification by Blessings Wanjiku, with sign language avatars for emergency access.";

export const metadata: Metadata = {
  metadataBase: new URL("https://rieraa.co.ke"),
  title: {
    default: "Rieraa — ALMA, ELMA & Aetheris",
    template: "%s · Rieraa",
  },
  description,
  applicationName: brand.name,
  authors: [{ name: brand.owner }],
  openGraph: {
    type: "website",
    siteName: brand.name,
    title: "Rieraa — ALMA, ELMA & Aetheris",
    description: brand.tagline.join(" "),
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rieraa — ALMA, ELMA & Aetheris",
    description: brand.tagline.join(" "),
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f0e6" },
    { media: "(prefers-color-scheme: dark)", color: "#0e1a21" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`h-full ${fontVariables}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBootScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <MotionRoot />
        <SignAvatarProvider>
          <Suspense fallback={<div className="site-header" style={{ height: "calc(var(--header-h) + 1px)" }} />}>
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
