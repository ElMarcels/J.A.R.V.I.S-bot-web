import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const metadataBase = (() => {
  try {
    return siteUrl ? new URL(siteUrl) : undefined;
  } catch {
    return undefined;
  }
})();

export const metadata: Metadata = {
  metadataBase,
  title: "JARVIS — More Than a Bot. An Entire Operating System.",
  description:
    "Meet JARVIS, the unified Discord operating system. Manage, secure, and automate your server through one intelligent platform.",
  applicationName: "J.A.R.V.I.S.",
  openGraph: {
    title: "JARVIS — More Than a Bot. An Entire Operating System.",
    description:
      "A unified Discord ecosystem for managing, securing, and automating your server.",
    type: "website",
    ...(siteUrl ? { url: siteUrl } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: "JARVIS — More Than a Bot. An Entire Operating System.",
    description:
      "A unified Discord ecosystem for managing, securing, and automating your server.",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}