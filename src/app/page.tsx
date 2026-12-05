import Link from 'next/link'
import { getSetting } from './actions/settings'
import Footer from '@/components/Footer'
import { LOGEMENTS, LOGEMENT_INFO } from '@/lib/logements'

export const revalidate = 60 // Revalidate cache every 60 seconds

/** Page d'accueil de fermedelabeoux.fr : choix entre les deux hébergements. */
export default async function Home() {
  const heroImages = await Promise.all(LOGEMENTS.map((l) => getSetting('hero_image', l)))

  return (
    <>
      <main className="flex flex-col items-center px-4 pt-12 pb-4">
        <header className="text-center mb-10">
          <p className="text-4xl md:text-5xl font-tangerine font-bold text-primary">Bienvenue à la</p>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            FERME DE LA <span className="text-primary">BEOUX.</span>
          </h1>
          <p className="mt-4 text-lg text-gray-700">
            Deux hébergements au pied du Dévoluy — Montmaur, Hautes-Alpes
          </p>
        </header>

        <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 gap-6">
          {LOGEMENTS.map((logement, i) => {
            const info = LOGEMENT_INFO[logement]
            const image = heroImages[i]
            return (
              <Link
                key={logement}
                href={info.path}
                className="group relative rounded-4xl overflow-hidden border-5 border-primary h-[60vh] min-h-[360px] flex items-end bg-primary-dark bg-cover bg-center"
                style={image ? { backgroundImage: `url('${image}')` } : undefined}
              >
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/25 transition-colors duration-500" />
                <div className="relative z-10 w-full p-8 text-white">
                  <h2 className="text-5xl md:text-6xl font-bold tracking-tight">
                    LA <span className="text-secondary">{info.motCle}.</span>
                  </h2>
                  <p className="mt-2 text-lg opacity-90">{info.accroche}</p>
                  <span className="mt-6 inline-flex items-center gap-2 bg-white text-primary font-bold py-3 px-6 rounded-full shadow-md group-hover:bg-secondary group-hover:text-gray-900 transition-colors text-sm">
                    Découvrir {info.nom}
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </main>
      <Footer />
    </>
  )
}
