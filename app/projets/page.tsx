import { connection } from 'next/server'
import Dossiers from '@/components/projets/Dossiers'
import styles from './projets.module.css'

export const metadata = {
  title: 'Projets',
  description:
    "Les projets : personnels, de cours et d'équipe.",
}

export default async function ProjetsPage() {
  // Render the folder named in the URL in the initial HTML.
  await connection()

  return (
    <div className={styles.container}>
      {/* No visible heading: the folders speak for themselves; this one is for screen readers and search */}
      <h1 className="sr-only">Projets</h1>

      <Dossiers />
    </div>
  )
}
