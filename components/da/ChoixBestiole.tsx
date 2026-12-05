"use client"

import Sprite from '@/components/accueil/BestioleSprite'
import { BESTIOLES } from '@/components/accueil/bestioles'
import { choisirBestiole, useBestiole } from '@/components/accueil/choixBestiole'
import styles from './ChoixBestiole.module.css'

/*
 * Quatre petites têtes pour choisir sa bestiole : Bleu (Clark), Mousse, Braise ou Guimauve, l'équipe
 * de Clark. Le choix change la bestiole qui se promène et la teinte de l'orbe de Clark ; il est gardé
 * dans le navigateur pour la visite suivante.
 */
export default function ChoixBestiole() {
  const choisie = useBestiole()
  return (
    <div className={styles.choix} role="group" aria-label="choisir sa bestiole">
      {BESTIOLES.map(b => (
        <button
          key={b.id}
          type="button"
          className={styles.tete}
          aria-pressed={choisie === b.id}
          aria-label={`choisir ${b.nom}`}
          title={b.nom}
          onClick={() => choisirBestiole(b.id)}
        >
          <svg width={20} height={16} viewBox="0 -10 12 9" aria-hidden="true" shapeRendering="crispEdges">
            <Sprite forme={b.id} sansPattes />
          </svg>
        </button>
      ))}
    </div>
  )
}
