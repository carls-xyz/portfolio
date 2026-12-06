/*
 * Tests of the data behind the home page's small world map
 * (components/accueil/carteMondeDonnees.ts), run by Node's own test runner: `npm test`.
 */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { CONTINENTS, HAUTEUR, LARGEUR, PARIS, projeter } from '../components/accueil/carteMondeDonnees.ts'

/** Every "x y" pair of a path's `d` attribute. */
function points(d: string): { x: number; y: number }[] {
  return [...d.matchAll(/[ML](-?[\d.]+) (-?[\d.]+)/g)].map(m => ({ x: Number(m[1]), y: Number(m[2]) }))
}

test('the projection maps degrees onto the 200 × 100 frame', () => {
  assert.deepEqual(projeter(0, 0), { x: 100, y: 50 })
  assert.deepEqual(projeter(-180, 90), { x: 0, y: 0 })
  assert.deepEqual(projeter(180, -90), { x: LARGEUR, y: HAUTEUR })
})

test('the dot sits on Paris (2.35° E, 48.86° N)', () => {
  assert.deepEqual(PARIS, { x: 101.3, y: 22.9 })
})

test('every continent is a closed path that stays inside the frame', () => {
  assert.ok(CONTINENTS.length >= 6)
  for (const { nom, d } of CONTINENTS) {
    assert.match(d, /^M/, nom)
    assert.match(d, /Z$/, nom)
    const pts = points(d)
    assert.ok(pts.length >= 8, `${nom}: too few points`)
    assert.equal(pts.length, d.split(/[ML]/).length - 1, `${nom}: unreadable point`)
    for (const { x, y } of pts) {
      assert.ok(x >= 0 && x <= LARGEUR && y >= 0 && y <= HAUTEUR, `${nom}: ${x} ${y} is outside the frame`)
    }
  }
})

/** Ray casting: is the point inside the closed outline? */
function dedans(p: { x: number; y: number }, contour: { x: number; y: number }[]): boolean {
  let dans = false
  for (let i = 0, j = contour.length - 1; i < contour.length; j = i++) {
    const a = contour[i]
    const b = contour[j]
    if ((a.y > p.y) !== (b.y > p.y) && p.x < a.x + ((p.y - a.y) / (b.y - a.y)) * (b.x - a.x)) dans = !dans
  }
  return dans
}

test('the dot is on land: inside the outline of Eurasia, and of no other continent', () => {
  for (const { nom, d } of CONTINENTS) {
    assert.equal(dedans(PARIS, points(d)), nom === 'eurasie', nom)
  }
})

test('the ray casting itself tells land from sea', () => {
  const eurasie = CONTINENTS.find(c => c.nom === 'eurasie')
  assert.ok(eurasie)
  const contour = points(eurasie.d)
  // Mid-Atlantic and the Bay of Bengal are outside, central Siberia is inside
  assert.equal(dedans(projeter(-30, 45), contour), false)
  assert.equal(dedans(projeter(88, 15), contour), false)
  assert.equal(dedans(projeter(100, 60), contour), true)
})
