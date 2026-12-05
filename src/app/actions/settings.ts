'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/utils/supabase/server'
import { getAuthenticatedClient, UNAUTHORIZED_MESSAGE } from '@/utils/supabase/auth'
import { LOGEMENT_INFO, parseLogement, type Logement } from '@/lib/logements'

export async function getSetting(key: string, logement: Logement = 'laremise') {
  const supabase = await createClient()
  const l = parseLogement(logement)

  const { data, error } = await supabase
    .from('settings')
    .select('value')
    .eq('logement', l)
    .eq('key', key)
    .maybeSingle()

  if (error) {
    console.error(`Erreur lors de la récupération du paramètre ${key} (${l}):`, error.message)
    return null
  }

  return data?.value || null
}

export async function updateSetting(key: string, value: string, logement: Logement = 'laremise') {
  const supabase = await getAuthenticatedClient()
  if (!supabase) {
    return { error: UNAUTHORIZED_MESSAGE }
  }
  const l = parseLogement(logement)

  const { error } = await supabase
    .from('settings')
    .upsert({ key, value, logement: l }, { onConflict: 'logement,key' })

  if (error) {
    console.error(`Erreur lors de l'enregistrement du paramètre ${key} (${l}):`, error.message)
    return { error: error.message }
  }

  revalidatePath('/')
  revalidatePath(LOGEMENT_INFO[l].path)
  return { success: true }
}
