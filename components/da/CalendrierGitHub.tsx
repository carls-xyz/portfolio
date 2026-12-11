"use client"

import { useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import type { Jour } from '@/lib/github'
import styles from './CalendrierGitHub.module.css'

/*
 * L'année de contributions GitHub, comme sur l'ancien portfolio : une case par jour, une colonne par
 * semaine. On la fait glisser (doigt, ou souris en cliquant-tirant), elle s'ouvre sur les semaines
 * récentes, et survoler ou toucher un jour affiche son nombre de contributions et sa date.
 */

type Bulle = { nombre: string; jour: string; x: number; y: number; fleche: number }

const DEMI_BULLE = 90
const SEUIL_GLISSE = 4

const jourFr = (date: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('fr-FR', { timeZone: 'UTC', ...options }).format(new Date(`${date.slice(0, 10)}T00:00:00Z`))
const nombre = (j: Jour) => (j.n === 0 ? 'aucune contribution' : j.n === 1 ? '1 contribution' : `${j.n} contributions`)
const dateLongue = (j: Jour) => jourFr(j.date, { weekday: 'long', day: 'numeric', month: 'long' })

export default function CalendrierGitHub({ jours }: { jours: Jour[] }) {
  const actifs = jours.filter(j => j.n > 0).length
  const zone = useRef<HTMLDivElement>(null)
  const defile = useRef<HTMLDivElement>(null)
  const glisse = useRef<{ x: number; depart: number; bouge: boolean } | null>(null)
  const [bulle, setBulle] = useState<Bulle | null>(null)
  const [tire, setTire] = useState(false)
  // Ce qui dépasse de chaque côté : un fondu y signale qu'on peut faire glisser, au lieu d'une coupe nette
  const [bords, setBords] = useState({ gauche: false, droite: false })
  const mesurer = () => {
    const d = defile.current
    if (d) setBords({ gauche: d.scrollLeft > 1, droite: d.scrollLeft < d.scrollWidth - d.clientWidth - 1 })
  }

  // Les semaines comme sur GitHub : elles commencent le dimanche
  const decalage = new Date(`${jours[0].date}T00:00:00Z`).getUTCDay()
  const colonnes = Math.ceil((jours.length + decalage) / 7)
  const mois = jours
    .map((j, i) => ({ j, colonne: Math.floor((i + decalage) / 7) }))
    .filter(({ j, colonne }) => j.date.endsWith('-01') && colonne <= colonnes - 2)
    .map(({ j, colonne }) => ({ colonne, nom: jourFr(j.date, { month: 'short' }).replace('.', '') }))

  // Ouvre sur les semaines les plus récentes
  useLayoutEffect(() => {
    const d = defile.current
    if (d) d.scrollLeft = d.scrollWidth
    mesurer()
    if (!d) return
    // Conserver les semaines récentes au passage bureau → mobile,
    // sans ramener à droite un visiteur qui explore l'historique.
    let limite = d.scrollWidth - d.clientWidth
    const observer = new ResizeObserver(() => {
      const nouvelleLimite = d.scrollWidth - d.clientWidth
      if (d.scrollLeft >= limite - 1) d.scrollLeft = nouvelleLimite
      limite = nouvelleLimite
      mesurer()
    })
    observer.observe(d)
    return () => observer.disconnect()
  }, [])

  const montrer = (cible: EventTarget | null) => {
    const el = cible instanceof Element ? cible.closest<HTMLElement>('[data-jour]') : null
    const c = zone.current
    if (!el || !c) return setBulle(null)
    const r = el.getBoundingClientRect()
    const z = c.getBoundingClientRect()
    const centre = r.left - z.left + r.width / 2
    if (centre < 0 || centre > z.width) return setBulle(null)
    const x = Math.min(Math.max(centre, DEMI_BULLE), z.width - DEMI_BULLE)
    setBulle({ nombre: el.dataset.nombre ?? '', jour: el.dataset.jour ?? '', x, y: r.top - z.top, fleche: centre - x })
  }

  // Souris : cliquer-tirer fait glisser l'année (le doigt glisse déjà nativement)
  const appui = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !defile.current) return
    glisse.current = { x: e.clientX, depart: defile.current.scrollLeft, bouge: false }
  }
  const deplace = (e: PointerEvent<HTMLDivElement>) => {
    const g = glisse.current
    if (g && defile.current) {
      const dx = e.clientX - g.x
      if (!g.bouge && Math.abs(dx) > SEUIL_GLISSE) {
        g.bouge = true
        setTire(true)
        setBulle(null)
        defile.current.setPointerCapture(e.pointerId)
      }
      if (g.bouge) {
        defile.current.scrollLeft = g.depart - dx
        return
      }
    }
    if (e.pointerType === 'mouse') montrer(e.target)
  }
  const relache = () => {
    glisse.current = null
    setTire(false)
  }

  return (
    <div ref={zone} className={styles.zone} onPointerLeave={() => !glisse.current && setBulle(null)}>
      <div
        ref={defile}
        className={styles.defile}
        data-tire={tire ? '' : undefined}
        data-gauche={bords.gauche ? '' : undefined}
        data-droite={bords.droite ? '' : undefined}
        onPointerDown={appui}
        onPointerMove={deplace}
        onPointerUp={relache}
        onPointerCancel={relache}
        onLostPointerCapture={relache}
        onKeyDown={e => { if (e.key === 'Escape') setBulle(null) }}
        // Toucher un jour (sans glisser) l'affiche
        onClick={e => montrer(e.target)}
        onScroll={() => {
          setBulle(null)
          mesurer()
        }}
      >
        <div className={styles.calendrier} style={{ '--colonnes': colonnes } as CSSProperties}>
          <div className={styles.mois} aria-hidden="true">
            {mois.map(m => (
              <span key={`${m.colonne}-${m.nom}`} style={{ gridColumnStart: m.colonne + 1 }}>
                {m.nom}
              </span>
            ))}
          </div>
          <ol className={styles.jours} aria-label="contributions par jour">
            {jours.map((j, i) => (
              <li
                key={j.date}
                data-niveau={j.niveau}
                data-nombre={nombre(j)}
                data-jour={dateLongue(j)}
                tabIndex={j.n > 0 ? 0 : undefined}
                aria-label={j.n > 0 ? `${nombre(j)} le ${dateLongue(j)}` : undefined}
                aria-hidden={j.n > 0 ? undefined : true}
                onFocus={e => montrer(e.currentTarget)}
                onBlur={() => setBulle(null)}
                style={{ gridRowStart: i === 0 ? decalage + 1 : undefined, '--x': Math.floor((i + decalage) / 7) / colonnes } as CSSProperties}
              />
            ))}
          </ol>
        </div>
      </div>
      <div className={styles.legende}>
        <span>{actifs} {actifs === 1 ? 'jour actif' : 'jours actifs'}</span>
        <span className={styles.echelle} aria-hidden="true">
          moins
          {[0, 1, 2, 3, 4].map(n => <i key={n} data-niveau={n} />)}
          plus
        </span>
      </div>
      {bulle && (
        <div
          className={styles.bulle}
          style={{ left: bulle.x, top: bulle.y, '--fleche': `${bulle.fleche}px` } as CSSProperties}
          aria-hidden="true"
        >
          <strong>{bulle.nombre}</strong>
          <span>{bulle.jour}</span>
        </div>
      )}
    </div>
  )
}
