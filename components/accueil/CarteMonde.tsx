import { CONTINENTS, HAUTEUR, LARGEUR, PARIS } from './carteMondeDonnees'
import styles from './CarteMonde.module.css'

/*
 * Une petite carte du monde en traits fins, avec un point sur Paris. Décorative : le mot « paris » est
 * déjà écrit dans le widget qui la porte, elle est donc cachée aux lecteurs d'écran. Les couleurs
 * viennent des variables du site et suivent le mode nuit sans règle à part.
 */
export default function CarteMonde() {
  return (
    <svg className={styles.carte} viewBox={`0 0 ${LARGEUR} ${HAUTEUR}`} aria-hidden="true" focusable="false">
      {CONTINENTS.map(c => (
        <path key={c.nom} className={styles.continent} d={c.d} />
      ))}
      <circle className={styles.halo} cx={PARIS.x} cy={PARIS.y} r={5} />
      <circle className={styles.point} cx={PARIS.x} cy={PARIS.y} r={2.5} />
    </svg>
  )
}
