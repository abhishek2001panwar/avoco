import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://avocawhitefield.com'),
  title: {
    default: 'Avoca Whitefield | Luxury Unisex Salon, Davines Scalp Spa & Bridal Studio Bengaluru',
    template: '%s | Avoca Salon Whitefield',
  },
  description:
    'Experience premier luxury unisex salon rituals in Siddapura, Whitefield, Bengaluru. Specializing in bespoke French Balayage, Italian Davines botanical hair & scalp spa, QOD Max Prime smoothing, Casmara 24K gold facials, nail couture, and luxury bridal makeup.',
  keywords: [
    'Luxury salon Whitefield',
    'Best hair salon in Whitefield Bengaluru',
    'Davines hair spa Bangalore',
    'French Balayage specialist Whitefield',
    'QOD Max Prime Brazilian smoothing Bangalore',
    'Cysteine hair treatment Whitefield',
    'Casmara 24K Gold facial salon Bangalore',
    'Nail art extensions Whitefield',
    'Marine algae pedicure Bengaluru',
    'Bridal makeup artist Whitefield Bangalore',
    'Unisex luxury salon Siddapura Nallurahalli',
  ],
  authors: [{ name: 'Avoca Whitefield' }],
  creator: 'Avoca Whitefield',
  publisher: 'Avoca Whitefield',
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
  alternates: {
    canonical: 'https://avocawhitefield.com',
  },
  openGraph: {
    title: 'Avoca Whitefield | Luxury Unisex Salon & Davines Scalp Spa',
    description:
      'Premier unisex salon & bespoke hair sanctuary in Siddapura, Whitefield, Bengaluru. Book Davines scalp rituals, Balayage, Casmara facials, and bridal couture.',
    url: 'https://avocawhitefield.com',
    siteName: 'Avoca Salon Whitefield',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&h=630&q=85',
        width: 1200,
        height: 630,
        alt: 'Avoca Whitefield Salon Atmosphere & Davines Hair Spa Bar',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Avoca Whitefield | Luxury Unisex Salon Bengaluru',
    description:
      'Bespoke French Balayage, Davines botanical scalp rituals, Casmara facials & bridal makeup in Whitefield, Bengaluru.',
    images: ['https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&h=630&q=85'],
  },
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
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BeautySalon',
  name: 'Avoca Whitefield',
  image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&h=630&q=85',
  '@id': 'https://avocawhitefield.com',
  url: 'https://avocawhitefield.com',
  telephone: '+919187537735',
  priceRange: '₹₹₹',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'No. 113/3, 1st Floor, Sree Byraweswara Arcade, Nallurahalli Main Rd, Siddapura',
    addressLocality: 'Whitefield, Bengaluru',
    addressRegion: 'Karnataka',
    postalCode: '560066',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 12.9698,
    longitude: 77.7499,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '10:30',
      closes: '20:00',
    },
  ],
  sameAs: [
    'https://instagram.com/avocawhitefield.bangalore',
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
