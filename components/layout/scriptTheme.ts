/*
 * The storage key and the inline script that applies a visitor's saved theme before the first paint
 * (« mode nuit » sets data-theme='dark'). Kept apart from the client modules so the server layout can
 * import it.
 */

export const CLE_THEME = 'theme'

/** Runs inline in <head>, before anything is painted */
export const SCRIPT_THEME = `try{if(localStorage.getItem('${CLE_THEME}')==='dark')document.documentElement.dataset.theme='dark'}catch(e){}`
