"use client"

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { useVerre } from '@/components/layout/verre'
import { CLE_DOSSIER, projets, type Contexte } from '@/data/projets'
import { AUCUN, cleOuverte, compteProjets } from '@/lib/dossiers'
import Cover from './Cover'
import ProjetsCard from './ProjetsCard'
import pageStyles from '@/app/projets/projets.module.css'
import styles from './Dossiers.module.css'

/*
 * The projects page as three glass folders, one per context. Each folder shows
 * its projects' covers peeking out; on hover they fan. A click opens a folder
 * (the covers lift out) and lists its projects below; a second click closes it.
 * The first folder is open on arrival, so the page never starts empty. The
 * choice is kept in the URL (?dossier=equipe, or ?dossier=aucun when all are
 * closed), so coming back from a project restores it.
 */

/* All three in the site's accent, i.e. the colour of the creature the visitor picked */
const DOSSIERS: { contexte: Contexte; cle: string; titre: string; section: string }[] = (
  [
    { contexte: 'Projet personnel', titre: 'Personnel', section: 'Projets personnels' },
    { contexte: 'Projet de cours', titre: 'Cours', section: 'Projets de cours' },
    { contexte: "Projet d'équipe", titre: 'Équipe', section: "Projets d'équipe" },
  ] as const
).map(d => ({ ...d, cle: CLE_DOSSIER[d.contexte] }))

const CLES = DOSSIERS.map(d => d.cle)

/*
 * The open folder, read from the URL (see cleOuverte); on the server, the first
 * folder. AUCUN stands for "all closed", so the snapshot is always a string.
 */
function abonner(rappel: () => void) {
  window.addEventListener('popstate', rappel)
  window.addEventListener('dossier', rappel)
  return () => {
    window.removeEventListener('popstate', rappel)
    window.removeEventListener('dossier', rappel)
  }
}
const lireDossier = () => cleOuverte(new URLSearchParams(window.location.search).get('dossier'), CLES) ?? AUCUN
const surServeur = () => CLES[0]

function choisir(cle: string | null) {
  const url = new URL(window.location.href)
  url.searchParams.set('dossier', cle ?? AUCUN)
  window.history.replaceState(null, '', url)
  window.dispatchEvent(new Event('dossier'))
  // On phones the folders are stacked and the projects open below them: bring the list into view
  if (cle && window.matchMedia('(max-width: 600px)').matches) {
    const calme = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    requestAnimationFrame(() =>
      document.getElementById('projets-du-dossier')?.scrollIntoView({ behavior: calme ? 'auto' : 'smooth', block: 'start' }),
    )
  }
}

export default function Dossiers() {
  const cle = useSyncExternalStore(abonner, lireDossier, surServeur)
  const ouvert = DOSSIERS.find(d => d.cle === cle)
  // Transitions désactivées jusqu'après l'hydratation : la synchro URL initiale ne s'anime pas.
  const [pret, setPret] = useState(false)
  useEffect(() => { setPret(true) }, [])
  /*
   * A Next.js link to /projets while already on /projets?dossier=… (the nav's
   * "Projets", the palette) re-renders this component before the router writes
   * the new URL, and fires neither popstate nor 'dossier': the old folder stayed
   * open under a URL that names another. After each commit the URL is final, so
   * re-read it then and resync when it disagrees.
   */
  useEffect(() => {
    if (lireDossier() !== cle) window.dispatchEvent(new Event('dossier'))
  })

  return (
    <>
      <div className={styles.dossiers} data-pret={pret || undefined} role="group" aria-label="Dossiers de projets">
        {DOSSIERS.map(d => {
          const liste = projets.filter(p => p.contexte === d.contexte)
          const ici = ouvert === d
          return (
            <button
              key={d.cle}
              type="button"
              className={styles.dossier}
              aria-pressed={ici}
              aria-controls="projets-du-dossier"
              aria-label={`${d.section}, ${compteProjets(liste.length)}`}
              onClick={() => choisir(ici ? null : d.cle)}
            >
              <span className={styles.dos} aria-hidden="true" />
              <span className={styles.feuilles} aria-hidden="true">
                {liste.slice(0, 3).map((p, i, tout) => (
                  <span
                    key={p.slug}
                    className={styles.feuille}
                    // -1, 0, 1 from left to right, so the fan opens around the middle one
                    style={{ '--i': i - (tout.length - 1) / 2 } as CSSProperties}
                  >
                    <Cover slug={p.slug} className={styles.feuilleCover} />
                  </span>
                ))}
              </span>
              <Face>
                <span className={styles.titre}>{d.titre}</span>
                <span className={styles.compte}>{compteProjets(liste.length)}</span>
              </Face>
            </button>
          )
        })}
      </div>

      <section id="projets-du-dossier" className={styles.liste} aria-label={ouvert?.section ?? 'Projets du dossier ouvert'}>
        {ouvert && (
          <div key={ouvert.cle} className={styles.contenu}>
            <h2 className={pageStyles.sousTitre}>{ouvert.section}</h2>
            <div className={pageStyles.grid}>
              {projets
                .filter(p => p.contexte === ouvert.contexte)
                .map(projet => (
                  <ProjetsCard key={projet.slug} projet={projet} />
                ))}
            </div>
          </div>
        )}
      </section>
    </>
  )
}

/** A folder's front panel in liquid glass; the three panels share one ink decision */
function Face({ children }: { children: ReactNode }) {
  const face = useRef<HTMLSpanElement>(null)
  useVerre(face, { lentille: true, groupe: 'dossiers', memoire: 'dossiers' })
  return (
    <span ref={face} className={styles.face} aria-hidden="true" data-verre="">
      {children}
    </span>
  )
}
