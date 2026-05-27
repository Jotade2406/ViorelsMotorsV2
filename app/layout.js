import './global.css';
import Script from 'next/script';

export const metadata = {
  metadataBase: new URL('https://viorelsmotors.com.bo'),
  title: {
    default: 'VIORELS MOTORS — Taller Automotriz de Confianza en Santa Cruz',
    template: '%s | VIORELS MOTORS',
  },
  description:
    'Taller automotriz profesional en Santa Cruz de la Sierra. Mecánica general, diagnóstico computarizado, suspensión, electricidad automotriz, aire acondicionado y mantenimiento preventivo. Más de 4,800 vehículos atendidos.',
  keywords: [
    'taller automotriz Santa Cruz',
    'mecánica automotriz Bolivia',
    'diagnóstico computarizado',
    'reparación de motor Santa Cruz',
    'frenos suspensión',
    'aire acondicionado automotriz',
    'mantenimiento preventivo',
    'taller mecánico de confianza',
    'Viorels Motors',
    'electricidad automotriz Santa Cruz',
  ],
  authors: [{ name: 'Viorels Motors' }],
  creator: 'Viorels Motors',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'VIORELS MOTORS — Taller Automotriz de Confianza',
    description:
      'Taller automotriz profesional en Santa Cruz de la Sierra. Diagnóstico computarizado, mecánica de precisión y servicio premium. Más de 20 años de experiencia.',
    type: 'website',
    locale: 'es_BO',
    siteName: 'Viorels Motors',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VIORELS MOTORS — Taller Automotriz en Santa Cruz',
    description:
      'Mecánica general, diagnóstico computarizado y servicio premium en Santa Cruz de la Sierra, Bolivia.',
  },
  alternates: {
    canonical: 'https://viorelsmotors.com.bo',
  },
};

// JSON-LD Structured Data
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AutoRepair',
  name: 'Viorels Motors',
  description:
    'Taller automotriz profesional en Santa Cruz de la Sierra. Mecánica general, diagnóstico computarizado, suspensión, electricidad y mantenimiento preventivo.',
  url: 'https://viorelsmotors.com.bo',
  telephone: '+591 76543210',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Av. Cristóbal de Mendoza 3ra anillo',
    addressLocality: 'Santa Cruz de la Sierra',
    addressRegion: 'Santa Cruz',
    addressCountry: 'BO',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: -17.7833,
    longitude: -63.1821,
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '08:00',
    closes: '19:00',
  },
  priceRange: 'Bs 150 - Bs 8500',
  currenciesAccepted: 'BOB',
  paymentAccepted: 'Cash, Credit Card',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    ratingCount: '1240',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Servicios Automotrices',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Reparación de Motor' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Sistema de Frenos' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Suspensión y Dirección' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Sistema Eléctrico' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Aire Acondicionado' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Mantenimiento Preventivo' } },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Rajdhani:wght@300;400;500;600;700&family=Manrope:wght@300;400;500;600;700;800&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-vm-deep text-white font-sans antialiased">
        {children}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-1479692290"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-1479692290');
          `}
        </Script>
      </body>
    </html>
  );
}