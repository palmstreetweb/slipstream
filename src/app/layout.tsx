import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { business } from "@/lib/business";
import { content } from "@/lib/content";

const inter = Inter({ variable: "--font-sans", subsets: ["latin"], display: "swap" });
const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
});
const jetbrains = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: content.metadata.title,
  description: content.metadata.description,
  metadataBase: new URL(business.url),
  alternates: { canonical: "/" },
  openGraph: {
    title: content.metadata.title,
    description: content.metadata.description,
    url: business.url,
    siteName: business.name,
    images: [{ url: content.metadata.ogImage, width: 1200, height: 630, alt: business.name }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: content.metadata.title,
    description: content.metadata.description,
    images: [content.metadata.ogImage],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": `${business.url}/#localbusiness`,
        name: business.name,
        description: content.metadata.description,
        url: business.url,
        telephone: business.phone,
        address: { "@type": "PostalAddress", streetAddress: business.address },
        image: `${business.url}/opengraph-image`,
        sameAs: business.socials.map((s) => s.href),
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrains.variable} h-full antialiased`}
      style={{ scrollBehavior: "smooth", colorScheme: "dark" }}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-bg text-ink">{children}</body>
    </html>
  );
}
