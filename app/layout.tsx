import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Analytics } from "@/components/analytics";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.surgepay.xyz";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "SurgePay - Send Money to India in Seconds | No Fees, Google Rates",
    template: "%s | SurgePay",
  },
  description:
    "Send money to India in seconds. No fees. Google rates. SurgePay is a fast, secure money transfer service that connects you to licensed partners for instant bank-to-bank transfers.",
  keywords: [
    "money transfer",
    "send money to India",
    "remittance",
    "international money transfer",
    "India remittance",
    "bank transfer",
    "instant money transfer",
    "no fees money transfer",
    "SurgePay",
  ],
  authors: [{ name: "SurgePay" }],
  creator: "SurgePay",
  publisher: "SurgePay",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "SurgePay",
    title: "SurgePay - Send Money to India in Seconds | No Fees, Google Rates",
    description:
      "Send money to India in seconds. No fees. Google rates. Fast, secure money transfer service with instant bank-to-bank transfers.",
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
    title: "SurgePay - Send Money to India in Seconds | No Fees, Google Rates",
    description:
      "Send money to India in seconds. No fees. Google rates. Fast, secure money transfer service.",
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
