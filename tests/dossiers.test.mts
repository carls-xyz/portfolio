/*
 * Tests of the folder logic of /projets (lib/dossiers.ts), run by Node's own
 * test runner: `npm test`.
 */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { AUCUN, cleOuverte, compteProjets } from '../lib/dossiers.ts'

const CLES = ['personnel', 'cours', 'equipe']

test('without a dossier parameter, the first folder opens', () => {
  assert.equal(cleOuverte(null, CLES), 'personnel')
})

test('a known key opens its folder', () => {
  assert.equal(cleOuverte('cours', CLES), 'cours')
  assert.equal(cleOuverte('equipe', CLES), 'equipe')
})

test('"aucun" closes every folder', () => {
  assert.equal(cleOuverte(AUCUN, CLES), null)
})

// Regression: ?dossier=xyz used to close every folder and leave the page empty
test('an unknown or empty key falls back to the first folder', () => {
  assert.equal(cleOuverte('xyz', CLES), 'personnel')
  assert.equal(cleOuverte('', CLES), 'personnel')
  assert.equal(cleOuverte('Equipe', CLES), 'personnel')
})

test('the count agrees with the number of projects', () => {
  assert.equal(compteProjets(0), '0 projet')
  assert.equal(compteProjets(1), '1 projet')
  assert.equal(compteProjets(2), '2 projets')
})
