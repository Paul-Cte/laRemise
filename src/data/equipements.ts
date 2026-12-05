import type { Logement } from '@/lib/logements'

export type Equipement = {
  /** Classes Font Awesome de l'icône */
  icon: string
  label: string
  detail?: string
  /** Affiché barré : ce que le logement ne propose pas */
  unavailable?: boolean
}

export type EquipementGroup = {
  title: string
  /** Icône facultative dans l'en-tête de la carte */
  icon?: string
  items: Equipement[]
}

/** Contenu de la modale « Ce que propose ce logement », par logement. */
export const EQUIPEMENTS: Record<Logement, EquipementGroup[]> = {
  laremise: [
  {
    "title": "Vues",
    "icon": "fa-solid fa-mountain-sun",
    "items": [
      {
        "icon": "fa-solid fa-panorama",
        "label": "Vues panoramiques"
      },
      {
        "icon": "fa-solid fa-tree",
        "label": "Vue sur le jardin"
      },
      {
        "icon": "fa-solid fa-mountain",
        "label": "Vue sur la montagne"
      }
    ]
  },
  {
    "title": "Salle de bain",
    "items": [
      {
        "icon": "fa-solid fa-sink",
        "label": "Salle de bain"
      },
      {
        "icon": "fa-solid fa-bath",
        "label": "Baignoire"
      },
      {
        "icon": "fa-solid fa-wind",
        "label": "Sèche-cheveux"
      },
      {
        "icon": "fa-solid fa-spray-can",
        "label": "Produits de nettoyage"
      },
      {
        "icon": "fa-solid fa-faucet-drip",
        "label": "Eau chaude"
      }
    ]
  },
  {
    "title": "Chambre et linge",
    "items": [
      {
        "icon": "fa-solid fa-jug-detergent",
        "label": "Lave-linge (Gratuit)",
        "detail": "dans le logement"
      },
      {
        "icon": "fa-solid fa-shirt",
        "label": "Cintres"
      },
      {
        "icon": "fa-solid fa-bed",
        "label": "Linge de lit"
      },
      {
        "icon": "fa-solid fa-mattress-pillow",
        "label": "Oreillers et couvertures supplémentaires"
      },
      {
        "icon": "fa-solid fa-person-through-window",
        "label": "Stores occultants"
      },
      {
        "icon": "fa-solid fa-shirt",
        "label": "Fer à repasser"
      }
    ]
  },
  {
    "title": "Divertissement",
    "items": [
      {
        "icon": "fa-solid fa-tv",
        "label": "Télévision"
      },
      {
        "icon": "fa-solid fa-volume-high",
        "label": "Système audio"
      },
      {
        "icon": "fa-solid fa-book-open",
        "label": "Livres et de quoi lire"
      }
    ]
  },
  {
    "title": "Famille",
    "items": [
      {
        "icon": "fa-solid fa-baby",
        "label": "Lit pour bébé"
      },
      {
        "icon": "fa-solid fa-baby-carriage",
        "label": "Lit parapluie"
      },
      {
        "icon": "fa-solid fa-puzzle-piece",
        "label": "Livres et jouets pour enfants"
      },
      {
        "icon": "fa-solid fa-chair",
        "label": "Chaise haute"
      }
    ]
  },
  {
    "title": "Chauffage et climatisation",
    "items": [
      {
        "icon": "fa-solid fa-snowflake",
        "label": "Climatisation"
      },
      {
        "icon": "fa-solid fa-temperature-arrow-up",
        "label": "Chauffage"
      }
    ]
  },
  {
    "title": "Sécurité à la maison",
    "items": [
      {
        "icon": "fa-solid fa-shield-halved",
        "label": "Détecteur de fumée"
      },
      {
        "icon": "fa-solid fa-shield",
        "label": "Détecteur de monoxyde de carbone"
      }
    ]
  },
  {
    "title": "Internet et bureau",
    "items": [
      {
        "icon": "fa-solid fa-wifi",
        "label": "Wifi"
      }
    ]
  },
  {
    "title": "Cuisine et salle à manger",
    "items": [
      {
        "icon": "fa-solid fa-kitchen-set",
        "label": "Cuisine",
        "detail": "Espace où les voyageurs peuvent cuisiner"
      },
      {
        "icon": "fa-regular fa-snowflake",
        "label": "Réfrigérateur"
      },
      {
        "icon": "fa-solid fa-microwave",
        "label": "Four à micro-ondes"
      },
      {
        "icon": "fa-solid fa-pan-frying",
        "label": "Casseroles et poêles, huile, sel et poivre"
      },
      {
        "icon": "fa-solid fa-utensils",
        "label": "Vaisselle et couverts"
      }
    ]
  },
  {
    "title": "Caractéristiques de l'emplacement",
    "items": [
      {
        "icon": "fa-solid fa-person-skiing",
        "label": "Au pied des pistes",
        "detail": "Les voyageurs peuvent accéder aux remontées mécaniques sans conduire ni prendre de transport payant"
      },
      {
        "icon": "fa-solid fa-door-open",
        "label": "Entrée privée",
        "detail": "Entrée par une rue différente ou un immeuble séparé"
      }
    ]
  },
  {
    "title": "Extérieur",
    "items": [
      {
        "icon": "fa-solid fa-tree",
        "label": "Arrière-cour privée - Clôture partielle",
        "detail": "Un espace ouvert du logement généralement recouvert d'herbe"
      },
      {
        "icon": "fa-solid fa-fire",
        "label": "Brasero"
      }
    ]
  },
  {
    "title": "Parking et installations",
    "items": [
      {
        "icon": "fa-solid fa-car",
        "label": "Stationnement gratuit sur place"
      },
      {
        "icon": "fa-solid fa-house",
        "label": "Logement de plain-pied",
        "detail": "Pas d'escaliers dans le logement"
      }
    ]
  },
  {
    "title": "Services",
    "items": [
      {
        "icon": "fa-solid fa-paw",
        "label": "Animaux acceptés",
        "detail": "Les animaux d'assistance sont toujours autorisés"
      },
      {
        "icon": "fa-regular fa-calendar-days",
        "label": "Séjours longue durée autorisés",
        "detail": "Séjours de 28 jours ou plus autorisés"
      },
      {
        "icon": "fa-solid fa-lock",
        "label": "Arrivée autonome",
        "detail": "Boîte à clé sécurisée"
      }
    ]
  }
],
  // D'après l'annonce Airbnb « La roulotte des foins » (décembre 2026)
  laroulotte: [
  {
    "title": "Salle de bain",
    "items": [
      {
        "icon": "fa-solid fa-wind",
        "label": "Sèche-cheveux"
      },
      {
        "icon": "fa-solid fa-pump-soap",
        "label": "Shampoing"
      },
      {
        "icon": "fa-solid fa-faucet-drip",
        "label": "Eau chaude"
      },
      {
        "icon": "fa-solid fa-soap",
        "label": "Gel douche"
      }
    ]
  },
  {
    "title": "Chambre et linge",
    "items": [
      {
        "icon": "fa-solid fa-toilet-paper",
        "label": "Produits de base",
        "detail": "Serviettes, draps, savon et papier toilette"
      },
      {
        "icon": "fa-solid fa-shirt",
        "label": "Cintres"
      },
      {
        "icon": "fa-solid fa-bed",
        "label": "Linge de lit",
        "detail": "Linge de lit en coton"
      },
      {
        "icon": "fa-solid fa-mattress-pillow",
        "label": "Oreillers et couvertures supplémentaires"
      },
      {
        "icon": "fa-solid fa-person-through-window",
        "label": "Stores ou rideaux occultants"
      },
      {
        "icon": "fa-solid fa-shirt",
        "label": "Fer à repasser"
      },
      {
        "icon": "fa-solid fa-bug-slash",
        "label": "Moustiquaire"
      },
      {
        "icon": "fa-solid fa-box-archive",
        "label": "Espace de rangement pour les vêtements",
        "detail": "Commode"
      }
    ]
  },
  {
    "title": "Divertissement",
    "items": [
      {
        "icon": "fa-solid fa-tv",
        "label": "TV HD",
        "detail": "TV connectée"
      }
    ]
  },
  {
    "title": "Chauffage et climatisation",
    "items": [
      {
        "icon": "fa-solid fa-snowflake",
        "label": "Climatisation"
      },
      {
        "icon": "fa-solid fa-temperature-arrow-up",
        "label": "Chauffage"
      }
    ]
  },
  {
    "title": "Sécurité à la maison",
    "items": [
      {
        "icon": "fa-solid fa-shield-halved",
        "label": "Détecteur de fumée"
      },
      {
        "icon": "fa-solid fa-shield",
        "label": "Détecteur de monoxyde de carbone"
      },
      {
        "icon": "fa-solid fa-fire-extinguisher",
        "label": "Extincteur"
      }
    ]
  },
  {
    "title": "Internet et bureau",
    "items": [
      {
        "icon": "fa-solid fa-wifi",
        "label": "Wifi"
      },
      {
        "icon": "fa-solid fa-laptop",
        "label": "Espace de travail dédié"
      }
    ]
  },
  {
    "title": "Cuisine et salle à manger",
    "items": [
      {
        "icon": "fa-solid fa-kitchen-set",
        "label": "Cuisine",
        "detail": "Petite cuisine équipée"
      },
      {
        "icon": "fa-solid fa-microwave",
        "label": "Four à micro-ondes"
      },
      {
        "icon": "fa-solid fa-pan-frying",
        "label": "Tout le nécessaire pour cuisiner",
        "detail": "Casseroles et poêles, huile, sel et poivre"
      },
      {
        "icon": "fa-solid fa-utensils",
        "label": "Vaisselle et couverts",
        "detail": "Assiettes, bols, tasses, couverts et autres ustensiles"
      },
      {
        "icon": "fa-regular fa-snowflake",
        "label": "Mini réfrigérateur"
      },
      {
        "icon": "fa-solid fa-icicles",
        "label": "Congélateur"
      },
      {
        "icon": "fa-solid fa-mug-hot",
        "label": "Bouilloire électrique"
      },
      {
        "icon": "fa-solid fa-mug-saucer",
        "label": "Machine à expresso"
      },
      {
        "icon": "fa-solid fa-wine-glass",
        "label": "Verres à vin"
      },
      {
        "icon": "fa-solid fa-bread-slice",
        "label": "Grille-pain"
      },
      {
        "icon": "fa-solid fa-fire-burner",
        "label": "Plaques de cuisson"
      },
      {
        "icon": "fa-solid fa-cheese",
        "label": "Appareil à raclette"
      },
      {
        "icon": "fa-solid fa-trash-can",
        "label": "Compacteur de déchets"
      },
      {
        "icon": "fa-solid fa-chair",
        "label": "Table à manger"
      },
      {
        "icon": "fa-solid fa-mug-hot",
        "label": "Café"
      }
    ]
  },
  {
    "title": "Caractéristiques de l'emplacement",
    "items": [
      {
        "icon": "fa-solid fa-door-open",
        "label": "Entrée privée",
        "detail": "Entrée par une rue différente ou un bâtiment séparé"
      },
      {
        "icon": "fa-solid fa-jug-detergent",
        "label": "Laverie automatique à proximité"
      }
    ]
  },
  {
    "title": "Extérieur",
    "items": [
      {
        "icon": "fa-solid fa-tree",
        "label": "Arrière-cour privée – Clôture intégrale",
        "detail": "Un espace ouvert du logement généralement recouvert d'herbe"
      },
      {
        "icon": "fa-solid fa-couch",
        "label": "Mobilier d'extérieur"
      },
      {
        "icon": "fa-solid fa-umbrella-beach",
        "label": "Hamac"
      },
      {
        "icon": "fa-solid fa-utensils",
        "label": "Espace repas en plein air"
      },
      {
        "icon": "fa-solid fa-fire",
        "label": "Barbecue électrique"
      },
      {
        "icon": "fa-solid fa-sun",
        "label": "Chaises longues"
      }
    ]
  },
  {
    "title": "Parking et installations",
    "items": [
      {
        "icon": "fa-solid fa-car",
        "label": "Stationnement gratuit sur place"
      },
      {
        "icon": "fa-solid fa-hot-tub-person",
        "label": "Jacuzzi privé",
        "detail": "Disponible toute l'année, ouvert 24h/24"
      }
    ]
  },
  {
    "title": "Services",
    "items": [
      {
        "icon": "fa-solid fa-suitcase",
        "label": "Dépôt de bagages autorisé",
        "detail": "Les voyageurs peuvent déposer leurs bagages avant ou après l'heure d'arrivée"
      },
      {
        "icon": "fa-regular fa-calendar-days",
        "label": "Séjours longue durée autorisés",
        "detail": "Séjours de 28 jours ou plus autorisés"
      },
      {
        "icon": "fa-solid fa-lock",
        "label": "Arrivée autonome",
        "detail": "Boîte à clé sécurisée"
      },
      {
        "icon": "fa-solid fa-broom",
        "label": "Ménage inclus"
      },
      {
        "icon": "fa-solid fa-mug-saucer",
        "label": "Petit-déjeuner local",
        "detail": "Sur réservation, 10 € par personne"
      }
    ]
  },
  {
    "title": "Ce qui n'est pas proposé",
    "items": [
      {
        "icon": "fa-solid fa-video",
        "label": "Caméras de surveillance extérieures",
        "unavailable": true
      },
      {
        "icon": "fa-solid fa-jug-detergent",
        "label": "Lave-linge",
        "unavailable": true
      },
      {
        "icon": "fa-solid fa-wind",
        "label": "Sèche-linge",
        "unavailable": true
      },
      {
        "icon": "fa-solid fa-paw",
        "label": "Animaux",
        "unavailable": true
      }
    ]
  }
],
}
