"use client"

import { useEffect, useRef, useState } from 'react'
import Sprite from '@/components/accueil/BestioleSprite'
import styles from './BestioleBalade.module.css'

/*
 * La bestiole de l'accueil (celle que le visiteur a choisie, Bleu par défaut), qui se promène : elle part vers un point au hasard (à 130 px au plus de
 * sa place), marche en agitant les pattes, s'arrête un moment, repart. Un clic la fait sauter.
 * Rien ne bouge si le visiteur a demandé moins d'animations, et elle se met en pause hors de l'écran
 * ou quand l'onglet est caché.
 */
const PORTEE = 130 // px de part et d'autre de sa place
const VITESSE = 42 // px par seconde

export default function BestioleBalade({ taille = 48 }: { taille?: number }) {
  const ref = useRef<HTMLButtonElement>(null)
  const [x, setX] = useState(0)
  const [duree, setDuree] = useState(0)
  const [gauche, setGauche] = useState(false)
  const [marche, setMarche] = useState(false)
  const [saut, setSaut] = useState(0)
  const arrivee = useRef<(() => void) | null>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let visible = true
    let position = 0
    let minuteur: number | undefined
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && minuteur === undefined) prochaine()
    })
    if (ref.current) io.observe(ref.current)

    // Une étape : marcher vers un point, puis se reposer, puis recommencer
    function prochaine() {
      minuteur = undefined
      if (!visible || document.hidden) return
      const cible = Math.round((Math.random() * 2 - 1) * PORTEE)
      const distance = Math.abs(cible - position)
      if (distance < 24) return void (minuteur = window.setTimeout(prochaine, 1200))
      const temps = distance / VITESSE
      setGauche(cible < position)
      setDuree(temps)
      setMarche(true)
      setX(cible)
      position = cible
      // L'arrivée est donnée par la fin de la transition (sinon les pattes s'arrêteraient avant elle)
      arrivee.current = () => {
        setMarche(false)
        minuteur = window.setTimeout(prochaine, 1500 + Math.random() * 3000)
      }
      minuteur = 0
    }
    const reprendre = () => { if (!document.hidden && minuteur === undefined) prochaine() }
    document.addEventListener('visibilitychange', reprendre)
    minuteur = window.setTimeout(prochaine, 1200)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', reprendre)
      window.clearTimeout(minuteur)
      arrivee.current = null
    }
  }, [])

  return (
    <span className={styles.piste} style={{ width: taille }}>
      <span
        className={styles.porteur}
        style={{ transform: `translateX(${x}px)`, transitionDuration: `${duree}s` }}
        onTransitionEnd={e => {
          if (e.target !== e.currentTarget) return
          const fin = arrivee.current
          arrivee.current = null
          fin?.()
        }}
      >
        <button
          ref={ref}
          type="button"
          className={styles.bestiole}
          data-marche={marche ? '' : undefined}
          onClick={() => setSaut(s => s + 1)}
          aria-label="la bestiole (cliquer pour la faire sauter)"
        >
          {/* Le sprite de l'ancien site : 12 × 10 pixels, pieds en y = 0 ; il contient les quatre formes */}
          <svg key={saut} width={Math.round((taille * 12) / 11)} height={taille} viewBox="0 -10 12 11" aria-hidden="true" shapeRendering="crispEdges" className={saut ? styles.saute : undefined}>
            <Sprite marche={marche} versLaGauche={gauche} />
          </svg>
        </button>
      </span>
    </span>
  )
}
