import type { Logement } from '@/lib/logements'

/** Textes des 6 bulles de la section « Présentation », dans l'ordre de la grille. Chaque bulle = une liste de lignes. */
export const PRESENTATION: Record<Logement, string[][]> = {
  laremise: [
    ['Ancienne grange', 'complètement rénovée', 'de 120m²'],
    ['Au pied du Dévoluy, à 15 min des pistes', 'de ski et 10 min de Veynes (tous', "commerces et supermarchés, Plan d'eau", 'riche en activités, restaurants...)'],
    ['Un jardin clos, des jeux pour enfants, terrasse', 'ombragée, barbecue vous attendent pour', 'vous reposer au calme, profiter de bons', 'moments en famille ou avec vos amis.'],
    ["Maison fraîche l'été et", "chaleureuse l'hiver avec son", 'chauffage au sol.'],
    ['Borne de recharge', 'électrique.'],
    ['Cuisine équipée, 3 chambres (6 couchages),', 'mezzanine avec coin détente et TV, grande', "salle de bain (douche à l'italienne, double", 'vasque) et 2 WC indépendants.'],
  ],
  // D'après l'annonce Airbnb « La roulotte des foins »
  laroulotte: [
    ['Roulotte tout confort', 'et chauffée', 'pour 2 personnes'],
    ['Au pied du Dévoluy, à 15 min des pistes', "de ski par une route d'accès directe et facile,", 'et à 10 min à pied du château de Montmaur.'],
    ['Un jardin clôturé, un hamac, des chaises', 'longues, un barbecue et un jacuzzi privé', 'pour vous ressourcer au calme,', 'à côté de notre ferme.'],
    ['Une ambiance bois', "et moderne, chauffée l'hiver", "et climatisée l'été."],
    ['Petit-déjeuner local', 'sur réservation (10€/pers).'],
    ['Petite cuisine équipée, sanitaires intérieurs,', 'Wifi, TV connectée, appareil à raclette.', 'Draps, serviettes et ménage inclus.'],
  ],
}
