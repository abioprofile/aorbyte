import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";
import { MotionProvider } from "@/components/motion-provider";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: {
    default: "Aorbyte Technologies — One tap. A connected Africa.",
    template: "%s | Aorbyte Technologies",
  },
  description: site.description,
  ...(site.url
    ? { metadataBase: new URL(site.url), alternates: { canonical: "/" } }
    : {}),
  openGraph: {
    title: "Aorbyte Technologies",
    description: site.description,
    type: "website",
    locale: "en_NG",
    siteName: site.name,
  },
  twitter: { card: "summary", title: site.name, description: site.description },
  icons: { icon: "/favicon.svg" },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#141715",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
