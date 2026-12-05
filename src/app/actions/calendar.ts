"use server";

import { revalidatePath } from 'next/cache';
import { getSetting, updateSetting } from './settings';
import { getAuthenticatedClient, UNAUTHORIZED_MESSAGE } from '@/utils/supabase/auth';
import { LOGEMENT_INFO, parseLogement, type Logement } from '@/lib/logements';

// Pas d'export : un fichier "use server" ne peut exporter que des fonctions async.
const ICAL_SETTING_KEY = 'ical_url';

type DateRange = { start: string; end: string };

/** Lit un flux iCal et renvoie les périodes réservées. Lève une erreur si le flux est invalide. */
async function fetchBookedDates(url: string, revalidate: number | false): Promise<DateRange[]> {
  const res = await fetch(url, revalidate === false ? { cache: 'no-store' } : { next: { revalidate } });
  if (!res.ok) {
    throw new Error(`Le calendrier a répondu avec une erreur (${res.status}).`);
  }
  const text = await res.text();
  if (!text.includes('BEGIN:VCALENDAR')) {
    throw new Error("Ce lien ne renvoie pas un calendrier iCal (.ics).");
  }

  const lines = text.split(/\r?\n/);
  const bookedDates: DateRange[] = [];
  let currentEvent: { start?: string; end?: string } | null = null;

  for (const line of lines) {
    if (line.startsWith('BEGIN:VEVENT')) {
      currentEvent = {};
    } else if (line.startsWith('END:VEVENT')) {
      if (currentEvent && currentEvent.start && currentEvent.end) {
        bookedDates.push({ start: currentEvent.start, end: currentEvent.end });
      }
      currentEvent = null;
    } else if (currentEvent) {
      if (line.startsWith('DTSTART')) {
        const match = line.match(/:(\d{4})(\d{2})(\d{2})/);
        if (match) currentEvent.start = `${match[1]}-${match[2]}-${match[3]}`;
      } else if (line.startsWith('DTEND')) {
        const match = line.match(/:(\d{4})(\d{2})(\d{2})/);
        if (match) currentEvent.end = `${match[1]}-${match[2]}-${match[3]}`;
      }
    }
  }
  return bookedDates;
}

export async function getBookedDates(logement: Logement = 'laremise') {
  const url = await getSetting(ICAL_SETTING_KEY, logement);
  if (!url) {
    return [];
  }
  try {
    return await fetchBookedDates(url, 3600);
  } catch (err) {
    console.error("Failed to fetch calendar", err);
    return [];
  }
}

/** Enregistre le lien iCal depuis l'admin, après avoir vérifié qu'il renvoie bien un calendrier. */
export async function updateIcalUrl(rawUrl: string, logement: Logement = 'laremise'): Promise<{ success?: true; count?: number; error?: string }> {
  if (!(await getAuthenticatedClient())) {
    return { error: UNAUTHORIZED_MESSAGE };
  }

  const url = rawUrl.trim();
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return { error: "Ce n'est pas un lien valide." };
  }
  if (parsed.protocol !== 'https:') {
    return { error: 'Le lien doit commencer par https://' };
  }

  let count: number;
  try {
    count = (await fetchBookedDates(url, false)).length;
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'Impossible de lire ce calendrier.' };
  }

  const l = parseLogement(logement);
  const result = await updateSetting(ICAL_SETTING_KEY, url, l);
  if (result.error) {
    return { error: result.error };
  }

  revalidatePath(LOGEMENT_INFO[l].path);
  revalidatePath('/admin');
  return { success: true, count };
}
