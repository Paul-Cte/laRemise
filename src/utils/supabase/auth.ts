import { createClient } from './server'

/**
 * Retourne un client Supabase uniquement si la requête vient d'un utilisateur connecté.
 *
 * Les server actions sont des endpoints POST publics : le proxy ne protège que les pages
 * /admin, pas les actions elles-mêmes. Toute action qui écrit ou supprime doit donc passer
 * par ce helper.
 */
export async function getAuthenticatedClient() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return null
  }

  return supabase
}

export const UNAUTHORIZED_MESSAGE = 'Non autorisé : veuillez vous reconnecter.'
