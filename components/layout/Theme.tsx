"use client"

import type { MouseEvent } from 'react'
import { appliquerTheme, transitionCercle, useThemeClair } from './themeEtat'
import { annoncer } from './annonces'

/**
 * « mode nuit » / « mode jour » in the top bar. Where View Transitions exist, the new theme
 * spreads from the button in a growing circle; otherwise, or with reduced
 * motion, it simply switches.
 */
export default function Theme() {
  const clair = useThemeClair()

  const basculer = (e: MouseEvent<HTMLButtonElement>) => {
    const suivant = !clair
    annoncer(suivant ? 'Thème clair' : 'Thème sombre')
    // The circle starts at the click (or the button's centre from the keyboard)
    const bouton = e.currentTarget.getBoundingClientRect()
    transitionCercle(
      e.clientX || bouton.left + bouton.width / 2,
      e.clientY || bouton.top + bouton.height / 2,
      () => appliquerTheme(suivant),
    )
  }

  return (
    <button
      type="button"
      className="pilule"
      data-nue=""
      onClick={basculer}
    >
      {clair ? 'mode nuit' : 'mode jour'}
    </button>
  )
}
