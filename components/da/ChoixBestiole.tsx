"use client"

import Sprite from '@/components/accueil/BestioleSprite'
import { BESTIOLES } from '@/components/accueil/bestioles'
import { choisirBestiole, useBestiole } from '@/components/accueil/choixBestiole'
import { Button, ToggleGroup } from '@/components/ui/Controls'
import styles from './ChoixBestiole.module.css'

/*
 * Quatre petites têtes pour choisir sa bestiole : Bleu (Clark), Mousse, Braise ou Guimauve, l'équipe
 * de Clark. Le choix change la bestiole qui se promène ; il est gardé
 * dans le navigateur pour la visite suivante.
 */
export default function ChoixBestiole() {
  const choisie = useBestiole()
  return (
    <ToggleGroup className={styles.choix} aria-label="choisir sa bestiole">
      {BESTIOLES.map(b => (
        <Button
          key={b.id}
          iconOnly
          className={styles.tete}
          aria-pressed={choisie === b.id}
          aria-label={`choisir ${b.nom}`}
          title={b.nom}
          onClick={() => choisirBestiole(b.id)}
        >
          <svg width={20} height={16} viewBox="0 -10 12 9" aria-hidden="true" shapeRendering="crispEdges">
            <Sprite forme={b.id} sansPattes />
          </svg>
        </Button>
      ))}
    </ToggleGroup>
  )
}
