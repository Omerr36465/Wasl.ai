import type { Metadata } from 'next';
import './globals.css';
import { Inter, Orbitron } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const orbitron = Orbitron({
  subsets: ['latin'],
  variable: '--font-orbitron',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://wasltech.sa'),
  title: {
    default: 'WaslTech — Digital Transformation • AI Solutions • Enterprise Technology',
    template: '%s | WaslTech',
  },
  description:
    'WaslTech is a Saudi technology company specializing in digital transformation, AI solutions, enterprise software, IT infrastructure, cybersecurity, cloud computing, networking, IoT, and managed IT services.',
  keywords: [
    'WaslTech',
    'Saudi Arabia technology',
    'digital transformation',
    'AI solutions',
    'enterprise software',
    'cybersecurity',
    'cloud computing',
    'IT infrastructure',
    'IoT',
    'managed IT services',
    'web development',
    'mobile development',
  ],
  authors: [{ name: 'WaslTech' }],
  creator: 'WaslTech',
  publisher: 'WaslTech',
  alternates: {
    canonical: 'https://wasltech.sa',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://wasltech.sa',
    siteName: 'WaslTech',
    title: 'WaslTech — Digital Transformation • AI Solutions • Enterprise Technology',
    description:
      'Saudi technology company specializing in digital transformation, AI solutions, enterprise software, IT infrastructure, cybersecurity, and cloud computing.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'WaslTech — Build the Future Together',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WaslTech — Digital Transformation • AI Solutions',
    description:
      'Saudi technology company specializing in digital transformation, AI solutions, and enterprise technology.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  category: 'technology',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'WaslTech',
  url: 'https://wasltech.sa',
  email: 'info@wasltech.sa',
  telephone: '+966 567585892',
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'SA',
    addressRegion: 'Riyadh',
  },
  description:
    'Saudi technology company specializing in digital transformation, AI solutions, enterprise software, IT infrastructure, cybersecurity, and cloud computing.',
  slogan: "Let's Build the Future Together.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${orbitron.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
