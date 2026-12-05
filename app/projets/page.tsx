import Link from 'next/link'
import Orbe from '@/components/da/Orbe'
import { CLE_DOSSIER, projets } from '@/data/projets'
import { cleOuverte, compteProjets } from '@/lib/dossiers'
import styles from './projets.module.css'

export const metadata = {
  title: 'Projets',
  description: "Les projets : personnels, de cours et d'équipe.",
}

/* Les trois dossiers ; la pastille de chaque projet prend la teinte du sien */
const DOSSIERS = [
  { cle: 'personnel', titre: 'perso' },
  { cle: 'cours', titre: 'cours' },
  { cle: 'equipe', titre: 'équipe' },
] as const
const CLES = DOSSIERS.map(d => d.cle)

type Props = { searchParams: Promise<{ dossier?: string }> }

/*
 * Tous les projets en une liste sobre : pastille, nom, résumé, dossier, année. Le filtre garde son
 * choix dans l'adresse (?dossier=cours), ce qui permet d'y revenir depuis la page d'un projet.
 */
export default async function ProjetsPage({ searchParams }: Props) {
  const { dossier } = await searchParams
  const cle = cleOuverte(dossier ?? null, CLES)
  const liste = cle ? projets.filter(p => CLE_DOSSIER[p.contexte] === cle) : projets
  const titreDe = (k: string) => DOSSIERS.find(d => d.cle === k)?.titre ?? k

  return (
    <div className={styles.page}>
      <header className={styles.entete}>
        <h1 className={styles.titre}>projets</h1>
        <p className="secondaire">{compteProjets(projets.length)}, du plus récent au plus ancien. perso, cours ou équipe.</p>
      </header>

      <nav className={styles.filtres} aria-label="filtrer par dossier">
        <Link href="/projets" className="pilule" data-nue={cle ? '' : undefined} aria-current={cle ? undefined : 'page'} scroll={false}>
          tout · {projets.length}
        </Link>
        {DOSSIERS.map(d => {
          const n = projets.filter(p => CLE_DOSSIER[p.contexte] === d.cle).length
          const actif = cle === d.cle
          return (
            <Link key={d.cle} href={`/projets?dossier=${d.cle}`} className="pilule" data-nue={actif ? undefined : ''} aria-current={actif ? 'page' : undefined} scroll={false}>
              <Orbe teinte={d.cle} taille={10} />
              {d.titre} · {n}
            </Link>
          )
        })}
      </nav>

      <ol className={styles.liste}>
        {liste.map(p => {
          const k = CLE_DOSSIER[p.contexte] as (typeof CLES)[number]
          return (
            <li key={p.slug}>
              <Link href={`/projets/${p.slug}`} className={styles.ligne}>
                <Orbe teinte={k} taille={12} />
                <span className={styles.nom}>{p.title}</span>
                <span className={styles.resume}>{p.tagline}</span>
                <span className={styles.meta}>{titreDe(k)}</span>
                <span className={styles.meta}>{p.annee}</span>
              </Link>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
