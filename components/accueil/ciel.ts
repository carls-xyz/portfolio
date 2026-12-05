import type { Ciel } from '@/lib/meteo'

/** Code météo WMO → libellé court, en minuscules */
export function libelleCiel({ code }: Ciel): string {
  if (code <= 1) return 'dégagé'
  if (code === 2) return 'éclaircies'
  if (code === 3) return 'couvert'
  if (code <= 48) return 'brouillard'
  if (code <= 57) return 'bruine'
  if (code <= 67) return 'pluie'
  if (code <= 77) return 'neige'
  if (code <= 82) return 'averses'
  if (code <= 86) return 'averses de neige'
  return 'orage'
}
