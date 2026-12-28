import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import { connection } from "next/server";
import "flag-icons/css/flag-icons.min.css";
import "./globals.css";
import QueryProvider from "@/providers/query-provider";
import { absoluteUrl, getSiteUrl } from "@/lib/seo/site-url";
import { Toaster } from "@/components/ui/sonner";
import { FormModalProvider } from "@/components/ui/FormModalProvider";
import { siteSettingsRepository } from "@/repositories/site-settings.repository";

export const dynamic = "force-dynamic";

const roboto = Roboto({
  weight: ['100', '300', '400', '500', '700', '900'],
  style: ['normal', 'italic'],
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

function toAbsoluteAsset(src?: string | null): string | undefined {
  if (!src) return undefined;
  if (src.startsWith('http://') || src.startsWith('https://')) return src;
  return absoluteUrl(src.startsWith('/') ? src : `/${src}`);
}

export async function generateMetadata(): Promise<Metadata> {
  await connection();
  let faviconUrl = '';
  let defaultOgImage = '';
  try {
    const globals = await siteSettingsRepository.getSeoGlobals({ fresh: true });
    faviconUrl = globals.faviconUrl || '';
    defaultOgImage = globals.defaultOgImage || '';
  } catch {
    // Keep the built-in favicon and metadata when settings are unavailable.
  }

  const iconVersion = encodeURIComponent(faviconUrl || 'default');
  const icon = `/favicon.ico?v=${iconVersion}`;
  const ogImage = toAbsoluteAsset(defaultOgImage);

  return {
    metadataBase: new URL(getSiteUrl()),
    title: {
      default: "ESS India - Enterprise ERP & Digital Transformation",
      template: "%s | ESS India",
    },
    description: "Enterprise software solutions, AI automation, and digital transformation for modern businesses.",
    icons: {
      icon,
      shortcut: icon,
      apple: icon,
    },
    openGraph: {
      type: "website",
      siteName: "ESS India",
      images: ogImage ? [{ url: ogImage }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      images: ogImage ? [ogImage] : undefined,
    },
  };
}

import { WebsiteChatWidget } from "@/components/chat/WebsiteChatWidget";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${roboto.variable} font-sans antialiased`}>
        <QueryProvider>
          {children}
        </QueryProvider>
        <Toaster />
        <FormModalProvider />
        <WebsiteChatWidget />
      </body>
    </html>
  );
}
