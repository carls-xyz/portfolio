import type { CSSProperties } from 'react'
import styles from './Orbe.module.css'

/*
 * L'orbe : une sphère en dégradé radial (centre saturé, bord pastel) avec un ombrage côté opposé à la
 * lumière, une lumière douce en haut à gauche et une petite ombre portée. Immobile. Décorative : le
 * texte voisin dit ce qu'elle désigne, elle est donc cachée aux lecteurs d'écran.
 *
 * Teintes : clark (l'assistant), et une par dossier de projets (personnel, cours, équipe).
 */
export type Teinte = 'clark' | 'personnel' | 'cours' | 'equipe'

export default function Orbe({ teinte, taille = 56, className }: { teinte: Teinte; taille?: number; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`${styles.orbe} ${className ?? ''}`}
      data-teinte={teinte}
      data-petite={taille <= 16 ? '' : undefined}
      style={{ '--taille': `${taille}px` } as CSSProperties}
    />
  )
}
