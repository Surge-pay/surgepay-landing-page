import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Analytics } from "@/components/analytics";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.surgepay.xyz";
const siteTitle =
  process.env.NEXT_PUBLIC_SITE_TITLE ||
  "SurgePay - Send Money to India in Seconds | No Fees, Google Rates";
const siteDescription =
  process.env.NEXT_PUBLIC_SITE_DESCRIPTION ||
  "Send money to India in seconds. No fees. Google rates. SurgePay is a fast, secure money transfer service that connects you to licensed partners for instant bank-to-bank transfers.";
const siteKeywords =
  process.env.NEXT_PUBLIC_SITE_KEYWORDS ||
  "money transfer,send money to India,remittance,international money transfer,India remittance,bank transfer,instant money transfer,no fees money transfer,SurgePay";
const titleTemplate = process.env.NEXT_PUBLIC_TITLE_TEMPLATE || "%s | SurgePay";

const keywordsArray = siteKeywords.split(",").map((keyword) => keyword.trim());

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: titleTemplate,
  },
  description: siteDescription,
  keywords: keywordsArray,
  authors: [{ name: "SurgePay" }],
  creator: "SurgePay",
  publisher: "SurgePay",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "SurgePay",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "SurgePay - Send Money to India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [`${siteUrl}/og-image.png`],
    creator: "@surgepay",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  manifest: "/manifest.json",
  other: {
    'facebook-domain-verification': 'ovcv97nfmad4vk1t22avvd89laih7b',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>
        <Providers>{children}</Providers>
        {GA_ID && <Analytics gaId={GA_ID} />}
      </body>
    </html>
  );
}
