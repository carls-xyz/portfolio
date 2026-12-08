"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useId, useRef, useState } from 'react'
import { Button } from '@/components/ui/Controls'
import Theme from './Theme'
import styles from './Header.module.css'

/*
 * La barre du haut : le pseudo à gauche, un bouton rond « + » à droite. Il ouvre une carte avec
 * projets, github, contact et le mode nuit ; le « + » tourne en « × » tant qu'elle est ouverte.
 * Elle se ferme avec Échap, un clic à côté ou un changement de page.
 */
const LIENS = [
  { href: '/projets', label: 'projets' },
  { href: '/contact', label: 'contact' },
]

/** github : l'adresse du profil, passée par la mise en page (côté serveur) */
export default function Header({ github }: { github: string }) {
  const pathname = usePathname()
  const [ouvert, setOuvert] = useState(false)
  const [page, setPage] = useState(pathname)
  const zone = useRef<HTMLDivElement>(null)
  const bouton = useRef<HTMLButtonElement>(null)
  const idMenu = useId()

  // Changement de page : la carte se referme
  if (page !== pathname) {
    setPage(pathname)
    setOuvert(false)
  }

  useEffect(() => {
    if (!ouvert) return
    const clic = (e: PointerEvent) => {
      if (!zone.current?.contains(e.target as Node)) setOuvert(false)
    }
    const touche = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOuvert(false)
        bouton.current?.focus()
      }
    }
    document.addEventListener('pointerdown', clic)
    document.addEventListener('keydown', touche)
    return () => {
      document.removeEventListener('pointerdown', clic)
      document.removeEventListener('keydown', touche)
    }
  }, [ouvert])

  return (
    <header className={styles.barre}>
      <Link href="/" className={styles.logo} aria-current={pathname === '/' ? 'page' : undefined}>
        carls-xyz
      </Link>
      <div className={styles.zone} ref={zone}>
        <Button
          ref={bouton}
          iconOnly
          variant="secondary"
          className={styles.bouton}
          aria-expanded={ouvert}
          aria-controls={idMenu}
          aria-label={ouvert ? 'fermer le menu' : 'ouvrir le menu'}
          onClick={() => setOuvert(o => !o)}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" className={styles.plus}>
            <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </Button>
        <nav id={idMenu} aria-label="Navigation principale" className={styles.carte} data-ouvert={ouvert ? '' : undefined} inert={!ouvert}>
          <ul>
            {LIENS.slice(0, 1).map(l => (
              <li key={l.href}>
                <Link href={l.href} className={styles.entree} aria-current={pathname.startsWith(l.href) ? 'page' : undefined}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={github} className={styles.entree} target="_blank" rel="noopener noreferrer">
                github
              </a>
            </li>
            {LIENS.slice(1).map(l => (
              <li key={l.href}>
                <Link href={l.href} className={styles.entree} aria-current={pathname.startsWith(l.href) ? 'page' : undefined}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Theme className={styles.entree} avecIcone />
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
