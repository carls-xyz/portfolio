"use client"

import type { MouseEvent } from 'react'
import { appliquerTheme, transitionCercle, useThemeClair } from './themeEtat'
import { annoncer } from './annonces'

/**
 * « mode nuit » / « mode jour » in the top bar. Where View Transitions exist, the new theme
 * spreads from the button in a growing circle; otherwise, or with reduced
 * motion, it simply switches.
 */
/** className : remplace le style de pilule (entrée du menu « + ») ; avecIcone : lune ou soleil devant le libellé */
export default function Theme({ className, avecIcone = false }: { className?: string; avecIcone?: boolean }) {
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
      className={className ?? 'pilule'}
      data-nue={className ? undefined : ''}
      onClick={basculer}
    >
      {avecIcone && (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" data-icone="">
          {clair ? (
            <path d="M13.5 9.6A6.3 6.3 0 0 1 5.4 1.5a4.6 4.6 0 0 0 0 0 6.3 6.3 0 1 0 8.1 8.1Z" />
          ) : (
            <>
              <circle cx="8" cy="8" r="3" />
              <path d="M8 1.5v1.5M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1 1M11.6 11.6l1 1M3.4 12.6l1-1M11.6 4.4l1-1" />
            </>
          )}
        </svg>
      )}
      {clair ? 'mode nuit' : 'mode jour'}
    </button>
  )
}
