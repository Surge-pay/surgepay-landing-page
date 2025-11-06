import "./globals.css";
import { Providers } from "@/components/providers";
import { Analytics } from "@/components/analytics";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "";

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
