/*
 * Tests of the folder logic of /projets (lib/dossiers.ts), run by Node's own
 * test runner: `npm test`.
 */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { AUCUN, cleOuverte, compteProjets } from '../lib/dossiers.ts'

const CLES = ['personnel', 'cours', 'equipe']

test('without a dossier parameter, every folder stays closed', () => {
  assert.equal(cleOuverte(null, CLES), null)
})

test('a known key opens its folder', () => {
  assert.equal(cleOuverte('personnel', CLES), 'personnel')
  assert.equal(cleOuverte('cours', CLES), 'cours')
  assert.equal(cleOuverte('equipe', CLES), 'equipe')
})

test('"aucun" closes every folder', () => {
  assert.equal(cleOuverte(AUCUN, CLES), null)
})

test('an unknown or empty key leaves every folder closed', () => {
  assert.equal(cleOuverte('xyz', CLES), null)
  assert.equal(cleOuverte('', CLES), null)
  assert.equal(cleOuverte('Equipe', CLES), null)
})

test('the count agrees with the number of projects', () => {
  assert.equal(compteProjets(0), '0 projet')
  assert.equal(compteProjets(1), '1 projet')
  assert.equal(compteProjets(2), '2 projets')
})
