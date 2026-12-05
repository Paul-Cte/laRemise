import { getPhotos } from '@/app/actions/photos'
import { getCategories } from '@/app/actions/categories'
import { getSetting } from '@/app/actions/settings'
import { LOGEMENT_INFO, type Logement } from '@/lib/logements'
import { EQUIPEMENTS } from '@/data/equipements'
import { PRESENTATION } from '@/data/presentation'
import Menu from '@/components/Menu'
import Title from '@/components/Title'
import Presentation from '@/components/Presentation'
import Banner from '@/components/Banner'
import BannerReserve from '@/components/BannerReserve'
import HebergementAccordion from '@/components/HebergementAccordion'
import ActivitiesSection from '@/components/ActivitiesSection'
import Timeline from '@/components/Timeline'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'

/** Page complète d'un hébergement (La Remise ou La Roulotte). Le contenu vient de l'admin, filtré par logement. */
export default async function LogementPage({ logement }: { logement: Logement }) {
  const info = LOGEMENT_INFO[logement]
  const photos = await getPhotos(logement)
  const categories = await getCategories(logement)
  const heroImage = await getSetting('hero_image', logement)

  const activitiesDataRaw = await getSetting('activities_data', logement);
  let activitiesData = undefined;
  if (activitiesDataRaw) {
    try {
      const cleanedRaw = activitiesDataRaw
        .replace(/\n/g, "\\n")
        .replace(/\r/g, "\\r")
        .replace(/[\x00-\x09\x0B-\x0C\x0E-\x1F\x7F-\x9F]/g, "");
      activitiesData = JSON.parse(cleanedRaw);
    } catch (e) {
      console.warn("Erreur de parsing activitiesData sur la page d'accueil:", e);
    }
  }

  const timelineDataRaw = await getSetting('timeline_data', logement);
  let timelineData = undefined;
  if (timelineDataRaw) {
    try {
      const cleanedRaw = timelineDataRaw
        .replace(/\n/g, "\\n")
        .replace(/\r/g, "\\r")
        .replace(/[\x00-\x09\x0B-\x0C\x0E-\x1F\x7F-\x9F]/g, "");
      timelineData = JSON.parse(cleanedRaw);
    } catch (e) {
      console.warn("Erreur de parsing timelineData sur la page d'accueil:", e);
    }
  }

  return (
    <>
      <Menu logement={logement} />
      <main className="flex flex-col items-center justify-center">
        {heroImage && (
          <section
            className="rounded-4xl overflow-hidden border-5 border-primary w-[98vw] h-[calc(100dvh-103px)] flex flex-col items-center justify-center bg-cover bg-center relative transition-transform duration-700 ease-out"
            style={{ backgroundImage: `url('${heroImage}')` }}
            aria-label={`Accueil Gîte ${info.nom}`}
          >
            <div className="absolute inset-0 bg-black/40 z-0"></div>
            <div className="relative z-10 text-center text-white p-4">
              <h1 className="text-7xl md:text-9xl font-bold mb-4 tracking-tight">
                LA <span className="text-secondary">{info.motCle}.</span>
              </h1>
              <p className="text-3xl md:text-5xl font-light italic font-tangerine">
                Gîte à la montagne — Montmaur, Hautes-Alpes
              </p>
            </div>
            <a 
              href="#presentation"
              className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center text-white/90 hover:text-white transition-transform hover:scale-105 cursor-pointer"
              aria-label="Découvrir le gîte"
            >
              <span className="text-xs uppercase tracking-widest font-semibold mb-1 drop-shadow">Découvrir</span>
              <svg className="w-6 h-6 animate-bounce drop-shadow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </a>
          </section>
        )}

        <section className="w-full max-w-7xl mx-auto p-4 mt-8" id="presentation">
          <Title text="PRÉSENTATION" />
          <Presentation cards={PRESENTATION[logement]} />
        </section>

        <Banner />

        <div className="w-full bg-primary-dark relative z-10 -mt-24 pt-32 pb-10">
          <section className="w-full max-w-7xl mx-auto p-4" id="hebergement">
              <Title text="HÉBERGEMENT" tone="light" />
              <HebergementAccordion
                categories={categories}
                photos={photos}
                equipements={EQUIPEMENTS[logement]}
                equipementsTitle={`Équipements de ${info.nom}`}
              />
          </section>
        </div>

        <section className="w-full max-w-7xl mx-auto p-4" id="activites">
          <Title text="ACTIVITÉS" />
          <div className="mt-4">
            <ActivitiesSection activities={activitiesData} />
            <div className="mt-16 mb-8">
              <Timeline timelineItems={timelineData} />
            </div>
          </div>
        </section>

        <BannerReserve />

        <section className="w-full max-w-7xl mx-auto p-4 mt-8" id="contact">
          <Title text="CONTACT" />
          <ContactSection logement={logement} />
        </section>
      </main>
      <Footer nom={info.nom} />
    </>
  )
}
