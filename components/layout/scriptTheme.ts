/*
 * The storage keys and the inline script that applies a visitor's saved choices before the first
 * paint: the theme (« mode nuit » sets data-theme='dark') and the creature (data-bestiole, which also
 * colours Clark's orb). Kept apart from the client modules so the server layout can import it.
 */

import { CLE_BESTIOLE } from '@/components/accueil/bestioles'

export const CLE_THEME = 'theme'

/** Runs inline in <head>, before anything is painted */
export const SCRIPT_THEME = `try{var d=document.documentElement;if(localStorage.getItem('${CLE_THEME}')==='dark')d.dataset.theme='dark';var b=localStorage.getItem('${CLE_BESTIOLE}');if(b&&/^(mousse|braise|guimauve)$/.test(b))d.dataset.bestiole=b}catch(e){}`
