'use client';

import { useState, useTransition } from 'react';
import { updateIcalUrl } from '@/app/actions/calendar';
import { useRouter } from 'next/navigation';
import type { Logement } from '@/lib/logements'

export default function CalendarSettingsForm({ icalUrl, logement }: { icalUrl: string; logement: Logement }) {
  const [currentUrl, setCurrentUrl] = useState(icalUrl);
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const router = useRouter();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    startTransition(async () => {
      const result = await updateIcalUrl(currentUrl, logement);
      if (result.error) {
        setMessage({ type: 'error', text: result.error });
        return;
      }
      const count = result.count ?? 0;
      setMessage({
        type: 'success',
        text: `Calendrier enregistré : ${count} réservation${count > 1 ? 's' : ''} trouvée${count > 1 ? 's' : ''}.`,
      });
      router.refresh();
    });
  };

  return (
    <form onSubmit={handleSave} className="space-y-4">
      <div>
        <label htmlFor="ical-url" className="block text-sm font-semibold text-gray-700 mb-1">
          Lien iCal (export du calendrier)
        </label>
        <input
          id="ical-url"
          type="url"
          required
          value={currentUrl}
          onChange={(e) => setCurrentUrl(e.target.value)}
          placeholder="https://www.airbnb.fr/calendar/ical/....ics?t=..."
          className="w-full bg-gray-50 border border-gray-200 text-gray-700 text-sm rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#7B7947]/50 focus:border-[#7B7947] transition-all font-medium"
        />
        <p className="text-xs text-gray-500 mt-2 leading-relaxed">
          Sur Airbnb : <strong>Annonces → votre logement → Disponibilités → Synchronisation des calendriers → Exporter le calendrier</strong>, puis copiez le lien.
          Les dates réservées s&apos;affichent dans le calendrier de la section Contact du site.
        </p>
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full bg-[#CBC3A2] hover:bg-[#7B7947] text-gray-800 hover:text-white px-5 py-3 rounded-xl font-bold transition-colors duration-300 shadow-sm disabled:opacity-50"
      >
        {isPending ? 'Vérification du calendrier...' : 'Enregistrer'}
      </button>

      {message && (
        <p className={`text-sm mt-2 font-medium ${message.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>
          {message.text}
        </p>
      )}
    </form>
  );
}
