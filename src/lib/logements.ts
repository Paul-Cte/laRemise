export const LOGEMENTS = ['laremise', 'laroulotte'] as const

export type Logement = (typeof LOGEMENTS)[number]

export const DEFAULT_LOGEMENT: Logement = 'laremise'

export const LOGEMENT_INFO: Record<Logement, { nom: string; motCle: string; path: string; accroche: string }> = {
  laremise: {
    nom: 'La Remise',
    motCle: 'REMISE',
    path: '/laremise',
    accroche: 'Ancienne grange rénovée de 120m² pour 6 personnes',
  },
  laroulotte: {
    nom: 'La Roulotte',
    motCle: 'ROULOTTE',
    path: '/laroulotte',
    accroche: 'Une roulotte au calme, au cœur de la ferme',
  },
}

export function isLogement(value: unknown): value is Logement {
  return typeof value === 'string' && (LOGEMENTS as readonly string[]).includes(value)
}

/** Renvoie un logement valide, ou La Remise par défaut. */
export function parseLogement(value: unknown): Logement {
  return isLogement(value) ? value : DEFAULT_LOGEMENT
}
