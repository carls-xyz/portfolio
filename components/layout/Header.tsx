"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Theme from './Theme'
import styles from './Header.module.css'

/*
 * La barre du haut : le pseudo en haut à gauche, la navigation en haut à droite. La page en cours est
 * une pilule pleine, les autres des liens nus. Sur téléphone, github et le mode nuit passent dans le
 * menu « plus ».
 */
const LIENS = [
  { href: '/projets', label: 'projets' },
  { href: '/contact', label: 'contact' },
]

/** github : l'adresse du profil, passée par la mise en page (côté serveur) */
export default function Header({ github }: { github: string }) {
  const pathname = usePathname()
  return (
    <header className={styles.barre}>
      <Link href="/" className={styles.logo} aria-current={pathname === '/' ? 'page' : undefined}>
        carls-xyz
      </Link>
      <nav aria-label="Navigation principale">
        <ul className={styles.liens}>
          {LIENS.map(l => {
            const actif = pathname.startsWith(l.href)
            return (
              <li key={l.href}>
                <Link href={l.href} className="pilule" data-nue={actif ? undefined : ''} aria-current={actif ? 'page' : undefined}>
                  {l.label}
                </Link>
              </li>
            )
          })}
          <li className={styles.large}>
            <a href={github} className="pilule" data-nue="" target="_blank" rel="noopener noreferrer">
              github
            </a>
          </li>
          <li className={styles.large}>
            <Theme />
          </li>
          <li className={styles.etroit}>
            <details className={styles.plus}>
              <summary className="pilule" data-nue="">plus</summary>
              <div className={styles.menu}>
                <a href={github} className="pilule" data-nue="" target="_blank" rel="noopener noreferrer">
                  github ↗
                </a>
                <Theme />
              </div>
            </details>
          </li>
        </ul>
      </nav>
    </header>
  )
}
