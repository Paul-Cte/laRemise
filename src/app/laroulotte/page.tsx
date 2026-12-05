import type { Metadata } from 'next'
import LogementPage from '@/components/LogementPage'

export const revalidate = 60 // Revalidate cache every 60 seconds

export const metadata: Metadata = {
  title: { absolute: 'La Roulotte | Ferme de la Beoux à Montmaur, Hautes-Alpes' },
  description: "Séjournez dans La Roulotte de la Ferme de la Beoux à Montmaur (05400), au pied du Dévoluy. Ferme laitière, rando et ski.",
  alternates: { canonical: '/laroulotte' },
  openGraph: {
    title: 'La Roulotte | Ferme de la Beoux à Montmaur (Hautes-Alpes)',
    description: 'Une roulotte au calme à la Ferme de la Beoux, au pied du Dévoluy.',
    url: '/laroulotte',
    siteName: 'Ferme de la Beoux',
    locale: 'fr_FR',
    type: 'website',
  },
}

export default function LaRoulottePage() {
  return <LogementPage logement="laroulotte" />
}
