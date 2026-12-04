/*
 * The folder logic of /projets that doesn't need a browser, kept apart so the
 * tests can run it (tests/dossiers.test.mts).
 */

/** In the URL when the visitor closed every folder */
export const AUCUN = 'aucun'

/**
 * The open folder, from the `dossier` parameter of the URL.
 * Without one, or with a key that names no folder (an old or mistyped link),
 * the first folder opens, so the page never comes up empty; `aucun` closes them all.
 */
export function cleOuverte(parametre: string | null, cles: readonly string[]): string | null {
  if (parametre === AUCUN) return null
  if (parametre !== null && cles.includes(parametre)) return parametre
  return cles[0] ?? null
}

/** "1 projet", "3 projets" */
export function compteProjets(n: number): string {
  return `${n} ${n > 1 ? 'projets' : 'projet'}`
}
