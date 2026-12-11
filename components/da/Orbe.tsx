import type { CSSProperties } from 'react'
import styles from './Orbe.module.css'

/* Bille décorative. La teinte Clark suit la bestiole, les dossiers gardent leur couleur. */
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
