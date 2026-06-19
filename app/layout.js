import './globals.css'

const LOGO = 'https://customer-assets.emergentagent.com/job_f829ae2d-0846-4b0a-8ac7-36a024f1f4a2/artifacts/tj4rtmfg_logo%20kebabholicc.jpg'

export const metadata = {
  metadataBase: new URL('https://holic-3d-showcase.preview.emergentagent.com'),
  title: 'KEBAB HOLIC Strasbourg | Le meilleur kebab fait maison — Route de Schirmeck',
  description:
    'KEBAB HOLIC — Le goût authentique du kebab fait maison à Strasbourg. Pain maison, viande préparée sur place, ingrédients frais et qualité premium. 279 Route de Schirmeck, 67200 Strasbourg. Noté 4,9/5 sur Google.',
  keywords: [
    'kebab strasbourg', 'meilleur kebab strasbourg', 'kebab route de schirmeck',
    'restaurant kebab strasbourg', 'pain maison strasbourg', 'kebab fait maison strasbourg',
    'kebab holic', 'doner strasbourg', 'yufka strasbourg',
  ],
  authors: [{ name: 'KEBAB HOLIC' }],
  openGraph: {
    title: 'KEBAB HOLIC Strasbourg | Kebab fait maison premium',
    description: 'Le goût authentique du kebab fait maison à Strasbourg. Noté 4,9/5 — 143 avis Google.',
    url: 'https://holic-3d-showcase.preview.emergentagent.com',
    siteName: 'KEBAB HOLIC',
    images: [{ url: LOGO, width: 1200, height: 1200, alt: 'KEBAB HOLIC' }],
    locale: 'fr_FR', type: 'website',
  },
  robots: { index: true, follow: true },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: 'KEBAB HOLIC',
  image: LOGO,
  '@id': 'https://holic-3d-showcase.preview.emergentagent.com',
  url: 'https://holic-3d-showcase.preview.emergentagent.com',
  telephone: '+33388123143',
  priceRange: '€€',
  servesCuisine: ['Kebab', 'Turc', 'Fast food', 'Halal'],
  address: { '@type': 'PostalAddress', streetAddress: '279 Route de Schirmeck', addressLocality: 'Strasbourg', postalCode: '67200', addressCountry: 'FR' },
  geo: { '@type': 'GeoCoordinates', latitude: 48.5685, longitude: 7.7102 },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', reviewCount: '143' },
  openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '11:30', closes: '23:00' }],
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className="dark">
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  )
}
