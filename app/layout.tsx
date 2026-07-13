import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Tenor_Sans, Italianno } from "next/font/google";
import "react-phone-number-input/style.css";
import "./globals.css";
import { wedding } from "@/data/wedding";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
  variable: "--font-body",
  display: "swap",
});

const tenor = Tenor_Sans({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-tenor",
  display: "swap",
});

const italianno = Italianno({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-italianno",
  display: "swap",
});

const { couple, weddingDate, venue } = wedding;
const title = "Our Wedding Invitation";
const description = `Together with our families, ${couple.bride.name} & ${couple.groom.name} joyfully invite you to celebrate their wedding at ${venue.name}.`;

export const metadata: Metadata = {
  metadataBase: new URL("https://wedding-invitation.example.com"),
  title: `${couple.bride.name} & ${couple.groom.name} | ${title}`,
  description,
  openGraph: {
    type: "website",
    title: `${couple.bride.name} & ${couple.groom.name} | ${title}`,
    description,
    images: [{ url: wedding.hero.image, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${couple.bride.name} & ${couple.groom.name}`,
    description,
    images: [wedding.hero.image],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#fdfbf7",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: `${couple.bride.name} & ${couple.groom.name} Wedding`,
  startDate: weddingDate,
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  location: { "@type": "Place", name: venue.name, address: venue.address },
  description,
  image: [wedding.hero.image],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorant.variable} ${tenor.variable} ${italianno.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="page-glow" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
