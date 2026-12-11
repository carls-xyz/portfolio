import assert from 'node:assert/strict'
import { test } from 'node:test'
import { projection, semer } from '../components/accueil/globe.ts'
import { CONTOURS } from '../components/accueil/carteMondeDonnees.ts'

test('Paris disparaît sur la face cachée et revient après un tour', () => {
  const paris = projection(2.35, 48.86, 0)
  assert.ok(paris && paris.y < 50)
  assert.equal(projection(2.35, 48.86, 180), null)
  assert.ok(Math.abs(projection(2.35, 48.86, 360)!.x - paris.x) < 1e-8)
})

test('les continents restent sur le disque pendant la rotation', () => {
  const points = semer(Object.values(CONTOURS))
  assert.ok(points.length > 500)
  for (const [lon, lat] of points) {
    for (let a = 0; a < 360; a += 30) {
      const p = projection(lon, lat, a)
      if (p) assert.ok(Math.hypot(p.x - 50, p.y - 50) <= 48.000001)
    }
  }
})
