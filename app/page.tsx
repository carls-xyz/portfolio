import Link from 'next/link'
import Orbe from '@/components/da/Orbe'
import BestioleBalade from '@/components/da/BestioleBalade'
import ChoixBestiole from '@/components/da/ChoixBestiole'
import Horloge from '@/components/accueil/Horloge'
import CarteMonde from '@/components/accueil/CarteMonde'
import { libelleCiel } from '@/components/accueil/ciel'
import { CLE_DOSSIER, projets } from '@/data/projets'
import { lireMeteo } from '@/lib/meteo'
import { lireActivite, UTILISATEUR_GITHUB } from '@/lib/github'
import CalendrierGitHub from '@/components/da/CalendrierGitHub'
import styles from './accueil.module.css'

export const metadata = {
  title: { absolute: 'carls-xyz' },
  description: 'Portfolio de développeur : agents, sites et applications.',
}

const TEINTE = { personnel: 'personnel', cours: 'cours', equipe: 'equipe' } as const

/*
 * L'accueil : un premier écran presque vide et collant ; au défilement, la feuille des widgets
 * (heure, météo, GitHub, dernier projet) monte par-dessus, pendant que le premier écran recule et
 * pâlit (accueil.module.css). Défilement natif, sans détournement de la molette.
 */
export default async function Home() {
  const [meteo, activite] = await Promise.all([lireMeteo(), lireActivite()])
  const dernier = projets[0]
  const mois = (date: string) => new Intl.DateTimeFormat('fr-FR', { month: 'long', timeZone: 'UTC' }).format(new Date(`${date.slice(0, 10)}T00:00:00Z`))
  const jourCourt = (date: string) => new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(new Date(`${date.slice(0, 10)}T00:00:00Z`))

  return (
    <>
      <div className={styles.depart} aria-hidden="true" />
      <section className={styles.ecran}>
        <div className={styles.centre}>
          <BestioleBalade />
          <h1 className={styles.nom}>carls-xyz</h1>
          <p className={styles.phrase}>développeur, étudiant à l&apos;iim. je construis des outils qui font gagner du temps : agents, sites, applications.</p>
          <div className={styles.actions}>
            <Link href="/projets" className="pilule" data-sombre="">voir les projets</Link>
            <Link href="/contact" className="pilule" data-nue="">me contacter</Link>
          </div>
          <ChoixBestiole />
        </div>

        <p className={`${styles.coin} ${styles.coinGauche}`}>
          paris · <Horloge format="court" />
          {meteo && ` · ${meteo.temperature}° ${libelleCiel(meteo.ciel)}`}
          {activite && (
            <>
              <br />
              {activite.total} contributions {activite.depuis ? `depuis ${mois(activite.depuis)}` : 'en un an'}
            </>
          )}
        </p>
        <Link href="/contact" className={`pilule ${styles.coin} ${styles.coinDroit}`} data-sombre="">contact</Link>
        <p className={styles.indice} aria-hidden="true">fais défiler ↓</p>
      </section>

      <section className={styles.ancre} aria-labelledby="tableau">
        <div className={styles.feuille}>
          <span className={styles.poignee} aria-hidden="true" />
          <div className={styles.interieur}>
            <div className={styles.entete}>
              <h2 id="tableau" className={styles.titre}>tableau de bord</h2>
              <span className="secondaire">en direct</span>
            </div>

            <div className={styles.grille}>
              <article className={styles.carte}>
                <p className={`secondaire ${styles.petit}`}>paris · <Horloge format="moment" /> · utc+1</p>
                <div className={styles.heureEtCarte}>
                  <p className={styles.grand}><Horloge format="complet" /></p>
                  <CarteMonde />
                </div>
                {meteo && (
                  <>
                    <p className={styles.ligne}>
                      <span className={styles.temp}>{meteo.temperature}°</span>
                      <span className="secondaire">{libelleCiel(meteo.ciel)} · ressenti {meteo.ressenti}°</span>
                    </p>
                    <ol className={styles.heures} aria-label="prochaines heures">
                      {meteo.heures.map(h => (
                        <li key={h.heure}>
                          <span className="secondaire">{Number(h.heure)} h</span>
                          {h.temperature}°
                        </li>
                      ))}
                    </ol>
                    <a href="https://open-meteo.com" target="_blank" rel="noopener noreferrer" className={`secondaire ${styles.petit} ${styles.source}`}>données open-meteo</a>
                  </>
                )}
              </article>

              {activite && (
                <article className={styles.carte}>
                  <p className={`secondaire ${styles.petit}`}>github</p>
                  <p className={styles.titre}>
                    {activite.total} contributions {activite.depuis ? `depuis ${mois(activite.depuis)}` : 'en un an'}
                  </p>
                  <CalendrierGitHub jours={activite.jours} />
                  <p className={styles.ligne}>
                    {activite.derniere && (
                      <span className={`secondaire ${styles.petit}`}>
                        dernière activité : {activite.derniere.depot}, le {jourCourt(activite.derniere.date)}
                      </span>
                    )}
                    <a href={`https://github.com/${UTILISATEUR_GITHUB}`} target="_blank" rel="noopener noreferrer" className={styles.petit} data-fleche="">profil <span aria-hidden="true">↗</span></a>
                  </p>
                </article>
              )}

              <article className={`${styles.carte} ${styles.large}`}>
                <p className={`secondaire ${styles.petit}`}>dernier projet</p>
                <div className={styles.projet}>
                  <Orbe teinte={dernier.slug === "clark" ? "clark" : TEINTE[CLE_DOSSIER[dernier.contexte] as keyof typeof TEINTE]} taille={40} />
                  <div>
                    <p className={styles.titre}>{dernier.title}</p>
                    <p className="secondaire">{dernier.tagline}</p>
                  </div>
                </div>
                <Link href={`/projets/${dernier.slug}`} className={styles.petit} data-fleche="">voir le projet <span aria-hidden="true">→</span></Link>
              </article>
            </div>

            <Link href="/projets" className="pilule" style={{ alignSelf: 'center', marginTop: 24 }}>tous les projets</Link>
          </div>
        </div>
      </section>
    </>
  )
}
