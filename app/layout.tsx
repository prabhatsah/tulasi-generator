import type React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Tulasi Generator Hub | Generator on Rent in Odisha | Silent DG Set Rental",
  description:
    "Tulasi Generator Hub offers reliable generator and silent DG set rental services across Odisha. Rent generators from 1 kVA to 500 kVA for events, construction, industrial, and emergency power backup in Bhubaneswar, Cuttack, Puri, and all over Odisha.",
  keywords:
    "generator on rent in Odisha, silent DG set on rent in Odisha, generator rental in Bhubaneswar, DG set on hire in Odisha, power generator rental Odisha, generator rental Cuttack, generator rental Puri",
  authors: [{ name: "Tulasi Generator Hub" }],
  openGraph: {
    title: "Generator on Rent in Odisha | Tulasi Generator Hub",
    description: "Reliable generator and silent DG set rental services across Odisha. 1 kVA to 500 kVA capacity available.",
    type: "website",
    locale: "en_IN",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      {
        // url: "/icon-light-32x32.png",
        url: "/tulasi-generator-logo.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        // url: "/icon-dark-32x32.png",
        url: "/tulasi-generator-logo.png",
        media: "(prefers-color-scheme: dark)",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Tulasi Generator Hub",
              description: "Generator and Silent DG Set Rental Service in Odisha",
              telephone: ["+917205128516", "+919583866555"],
              email: "akshaya76barik@gmail.com",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Bhubaneswar",
                addressRegion: "Odisha",
                addressCountry: "IN",
              },
              areaServed: {
                "@type": "State",
                name: "Odisha",
              },
              serviceType: ["Generator Rental", "Silent DG Set Rental", "Power Backup Solutions"],
            }),
          }}
        /> */}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "@id": "https://tulasigeneratorhub.in/#business",
              name: "Tulasi Generator Hub",
              url: "https://tulasigeneratorhub.in",
              logo: "https://tulasigeneratorhub.in/tulasi-generator-logo.png",
              image: "https://tulasigeneratorhub.in/tulasi-generator-logo.png",
              description: "Tulasi Generator Hub provides generator and silent DG set rental services across Odisha, from 1 kVA to 500 kVA.",
              telephone: ["+917205128516", "+919583866555"],
              email: "akshaya76barik@gmail.com",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Bhubaneswar",
                addressRegion: "Odisha",
                addressCountry: "IN",
              },
              areaServed: {
                "@type": "AdministrativeArea",
                name: "Odisha",
              },
              priceRange: "$$",
              sameAs: ["https://www.google.com/maps/place/Tulasi+Generator+Hub"],
              serviceType: ["Generator Rental", "Silent DG Set Rental", "Power Backup Solutions"],
            }),
          }}
        />
      </head>
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
