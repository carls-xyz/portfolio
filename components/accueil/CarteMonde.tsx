'use client'

import { useRef, useState } from 'react'
import { CONTOURS } from './carteMondeDonnees'
import { projection, semer } from './globe'
import styles from './CarteMonde.module.css'

const terres = semer(Object.values(CONTOURS))
const normalise = (angle: number) => ((angle + 540) % 360 + 360) % 360 - 180

export default function CarteMonde() {
  const [centre, tourner] = useState(0)
  const geste = useRef<{ id: number; x: number; angle: number; glisse: boolean } | null>(null)
  const paris = projection(2.35, 48.86, centre)
  // Trois chemins au lieu d'un élément par point, plus fins à l'horizon.
  const traces = ['', '', '']
  for (const [lon, lat] of terres) {
    const p = projection(lon, lat, centre)
    if (p) traces[p.z < 0.3 ? 0 : p.z < 0.65 ? 1 : 2] += 'M' + p.x.toFixed(2) + ' ' + p.y.toFixed(2) + 'h.01'
  }

  return (
    <div className={styles.globe} role="slider" tabIndex={0}
      aria-label="Longitude du globe" aria-valuemin={-180} aria-valuemax={180}
      aria-valuenow={Math.round(centre)}
      aria-valuetext={Math.abs(Math.round(centre)) + '° ' + (centre < 0 ? 'ouest' : 'est')}
      title="Glisser pour tourner · cliquer pour retrouver Paris"
      onKeyDown={e => {
        const touches: Record<string, number> = {
          ArrowRight: centre + 10, ArrowUp: centre + 10, ArrowLeft: centre - 10,
          ArrowDown: centre - 10, Home: -180, End: 180, Enter: 0, ' ': 0,
        }
        if (!Object.hasOwn(touches, e.key)) return
        e.preventDefault()
        tourner(Math.max(-180, Math.min(180, touches[e.key])))
      }}
      onPointerDown={e => {
        if (!e.isPrimary || e.button !== 0) return
        e.currentTarget.setPointerCapture(e.pointerId)
        geste.current = { id: e.pointerId, x: e.clientX, angle: centre, glisse: false }
      }}
      onPointerMove={e => {
        const g = geste.current
        if (!g || g.id !== e.pointerId) return
        const dx = e.clientX - g.x
        if (!g.glisse && Math.abs(dx) < 3) return
        g.glisse = true
        tourner(normalise(g.angle - dx * 145 / e.currentTarget.clientWidth))
      }}
      onPointerUp={e => {
        const g = geste.current
        if (g?.id === e.pointerId && !g.glisse) tourner(0)
      }}
      onLostPointerCapture={e => {
        if (geste.current?.id === e.pointerId) geste.current = null
      }}
    >
      <svg viewBox="0 0 100 100" aria-hidden="true">
        {traces.map((d, i) => <path key={i} d={d} stroke="currentColor" strokeLinecap="round"
          fill="none" strokeWidth={0.85 + i * 0.4} opacity={0.3 + i * 0.22} />)}
        {paris && <g transform={`translate(${paris.x} ${paris.y})`} fill="rgb(var(--accent))">
          <circle className={styles.halo} r="5" opacity=".22" />
          <circle r="2.6" stroke="var(--page)" strokeWidth="1" />
        </g>}
      </svg>
    </div>
  )
}
