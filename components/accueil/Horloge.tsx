"use client"

import { useSyncExternalStore } from 'react'

/*
 * L'heure de Paris, à la seconde (ou à la minute avec « court »). Rendue vide côté serveur : l'heure du
 * serveur ne serait pas celle de la visite. Avec « moment », le moment de la journée.
 */
function abonner(rappel: () => void) {
  const id = window.setInterval(rappel, 1000)
  return () => window.clearInterval(id)
}
const maintenant = () => Math.floor(Date.now() / 1000)

export default function Horloge({ format }: { format: 'complet' | 'court' | 'moment' }) {
  const s = useSyncExternalStore(abonner, maintenant, () => 0)
  if (!s) return <span aria-hidden="true">{format === 'moment' ? '' : '--:--'}</span>
  const date = new Date(s * 1000)
  const heure = (o: Intl.DateTimeFormatOptions) => date.toLocaleTimeString('fr-FR', { timeZone: 'Europe/Paris', ...o })
  if (format === 'moment') {
    const h = Number(heure({ hour: '2-digit' }))
    return <>{h < 6 ? 'la nuit' : h < 12 ? 'le matin' : h < 18 ? "l'après-midi" : 'en soirée'}</>
  }
  return (
    <time dateTime={date.toISOString()} style={{ fontVariantNumeric: 'tabular-nums' }}>
      {heure(format === 'complet' ? { hour: '2-digit', minute: '2-digit', second: '2-digit' } : { hour: '2-digit', minute: '2-digit' })}
    </time>
  )
}
