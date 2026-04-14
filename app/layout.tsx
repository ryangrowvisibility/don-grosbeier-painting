import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Don Grosbeier Painting | Stockton Painter Since 1991 | CSLB #640271",
  description: "Don Grosbeier Painting — 34 years serving Stockton, CA. CSLB Licensed #640271. Interior, exterior, sandblasting, drywall, faux finishes, lead paint removal. Free estimates. (209) 969-8974.",
  openGraph: {
    title: "Don Grosbeier Painting | Stockton's Trusted Painter Since 1991",
    description: "34 years of quality interior, exterior and specialty painting in Stockton. CSLB Licensed #640271. Sandblasting, plastering, faux painting, lead paint removal. Call (209) 969-8974.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bellefair&family=Barlow:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
