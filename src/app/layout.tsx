import type { Metadata } from "next";
import { Providers } from "./providers";
import { OG_IMAGE, SITE_LOCALE, SITE_NAME } from "@/lib/seo";
import { SITE_URL, INSTAGRAM_URL, WHATSAPP_NUMBER } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Delicias Elizabeth | Pastelería Artesanal en Wilde, Avellaneda",
    template: "%s | Delicias Elizabeth",
  },
  description:
    "Pastelería artesanal hecha con amor en Wilde, Avellaneda. Tortas, muffins y postres personalizados con envíos a CABA y GBA Sur.",
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: "website",
    locale: SITE_LOCALE,
    siteName: SITE_NAME,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} - logo`,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  "@id": `${SITE_URL}/#bakery`,
  name: SITE_NAME,
  url: SITE_URL,
  image: `${SITE_URL}${OG_IMAGE}`,
  logo: `${SITE_URL}/assets/logo.webp`,
  description:
    "Pastelería artesanal en Wilde, Avellaneda: tortas personalizadas, muffins y postres para eventos, con envíos a CABA y GBA Sur.",
  telephone: `+${WHATSAPP_NUMBER}`,
  // Negocio sin local a la calle: se informa la zona, no el domicilio.
  areaServed: [
    { "@type": "City", name: "Wilde" },
    { "@type": "City", name: "Avellaneda" },
    { "@type": "AdministrativeArea", name: "Ciudad Autónoma de Buenos Aires" },
    { "@type": "AdministrativeArea", name: "Gran Buenos Aires Sur" },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Wilde, Avellaneda",
    addressRegion: "Buenos Aires",
    addressCountry: "AR",
  },
  sameAs: [INSTAGRAM_URL],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="min-h-screen antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
