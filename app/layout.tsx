import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "The Hedgehog Café | Chandigarh's First Book Café",
    template: "%s | The Hedgehog Café",
  },
  description:
    "The Hedgehog Café in Sector 7-C, Chandigarh — Chandigarh's first book café. Over 3,000 books, specialty coffee, artisanal dishes with literary puns, co-working spaces, and live events. Where work and play meet.",
  metadataBase: new URL("https://thehedgehogcafe.com"),
  keywords: [
    "The Hedgehog Cafe",
    "Book Cafe Chandigarh",
    "Best Cafe Chandigarh",
    "Sector 7 Cafe",
    "Co-working Space Chandigarh",
    "Specialty Coffee Chandigarh",
    "Chandigarh Bookstore Cafe",
    "Literary Cafe",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://thehedgehogcafe.com",
    title: "The Hedgehog Café | Chandigarh's First Book Café",
    description:
      "A wood-panelled, book-lined sanctuary in Chandigarh. 3,000+ books, delicious continental food named with literary puns, live music, and artisanal coffee. Open daily, 9:30 AM – 11:30 PM.",
    siteName: "The Hedgehog Café",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Cozy wood-panelled library interior of The Hedgehog Café Chandigarh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Hedgehog Café | Chandigarh's First Book Café",
    description:
      "Bookstore, café, and co-working space in Sector 7-C, Chandigarh. 3,000+ books, live acoustic nights, poetry sessions, and specialty coffee.",
    images: ["/images/og-image.jpg"],
  },
  alternates: {
    canonical: "https://thehedgehogcafe.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Structured JSON-LD LocalBusiness data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": "The Hedgehog Café",
    "image": [
      "https://thehedgehogcafe.com/images/hero-bg.jpg",
      "https://thehedgehogcafe.com/images/interior-books.jpg",
      "https://thehedgehogcafe.com/images/cappuccino-tart.jpg"
    ],
    "@id": "https://thehedgehogcafe.com",
    "url": "https://thehedgehogcafe.com",
    "telephone": "+919876919276",
    "priceRange": "₹₹",
    "servesCuisine": "Café, Continental, Italian, American, BBQ, burgers, desserts, specialty coffee",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "SCF-12, Inner Market, Sector 7-C",
      "addressLocality": "Chandigarh",
      "postalCode": "160019",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 30.730248,
      "longitude": 76.801642
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        "opens": "09:30",
        "closes": "23:30"
      }
    ],
    "menu": "https://thehedgehogcafe.com/menu",
    "acceptsReservations": "True",
    "sameAs": [
      "https://www.instagram.com/thehedgehogcafe",
      "https://www.facebook.com/thehedgehogcafe"
    ]
  };

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col paper-grain selection:bg-amber selection:text-espresso relative">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
