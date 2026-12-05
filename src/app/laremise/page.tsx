import type { Metadata } from 'next'
import LogementPage from '@/components/LogementPage'

export const revalidate = 60 // Revalidate cache every 60 seconds

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://fermedelabeoux.fr'

export const metadata: Metadata = {
  title: { absolute: 'Gîte La Remise | Location de vacances à Montmaur, Hautes-Alpes' },
  description: "Séjournez au gîte La Remise à Montmaur (05400) au pied du Dévoluy. Grange rénovée de 120m² pour 6 personnes, ferme laitière, rando et ski. Réservez votre séjour !",
  alternates: { canonical: '/laremise' },
  openGraph: {
    title: 'Gîte La Remise | Location de vacances à Montmaur (Hautes-Alpes)',
    description: 'Venez vous ressourcer au gîte La Remise à Montmaur au pied du Dévoluy. Ancienne grange rénovée de 120m², 3 chambres, ferme laitière et grand calme.',
    url: '/laremise',
    siteName: 'Ferme de la Beoux',
    locale: 'fr_FR',
    type: 'website',
  },
}

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'LodgingBusiness',
  name: 'Gîte La Remise',
  alternateName: 'La Remise Montmaur',
  description: 'Gîte rural et maison de vacances de 120m² dans une ancienne grange rénovée au pied du Dévoluy à Montmaur (05400). 3 chambres pour 6 personnes, jardin clos, borne de recharge électrique et ferme laitière.',
  url: `${siteUrl}/laremise`,
  telephone: '+33672562464',
  email: 'cindy@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '665 Route du Devoluy',
    addressLocality: 'Montmaur',
    postalCode: '05400',
    addressRegion: 'Hautes-Alpes',
    addressCountry: 'FR',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 44.5714,
    longitude: 5.8736,
  },
  containsPlace: {
    '@type': 'Accommodation',
    name: 'Gîte complet 120m²',
    numberOfRooms: 3,
    occupancy: {
      '@type': 'QuantitativeValue',
      maxValue: 6,
    },
  },
  amenityFeature: [
    { '@type': 'LocationFeatureSpecification', name: 'Borne de recharge électrique', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Cuisine équipée', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Jardin clos et terrasse ombragée', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Barbecue', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Chauffage au sol', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Wifi gratuit', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Proche pistes de ski Dévoluy (15 min)', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Ferme laitière sur place', value: true },
  ],
  priceRange: '€€',
};

export default function LaRemisePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <LogementPage logement="laremise" />
    </>
  )
}
