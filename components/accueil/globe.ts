const deg = Math.PI / 180
const tilt = 22 * deg

/** Projection orthographique sur la face visible de la sphère. */
export function projection(lon: number, lat: number, centre: number) {
  const phi = lat * deg
  const delta = (lon - centre) * deg
  const avant = Math.cos(phi) * Math.cos(delta)
  const z = avant * Math.cos(tilt) + Math.sin(phi) * Math.sin(tilt)
  if (z <= 0) return null
  return {
    x: 50 + 48 * Math.cos(phi) * Math.sin(delta),
    y: 50 - 48 * (Math.sin(phi) * Math.cos(tilt) - avant * Math.sin(tilt)),
    z,
  }
}

type Point = readonly [number, number]

/** Espacement constant à la surface, même près des pôles. */
export function semer(contours: readonly (readonly Point[])[]) {
  const points: Point[] = []
  for (let lat = -84; lat <= 84; lat += 3) {
    const n = Math.round(120 * Math.cos(lat * deg))
    for (let i = 0; i < n; i++) {
      const lon = i * 360 / n - 180
      const terre = contours.some(poly => {
        let dedans = false
        let [a, b] = poly[poly.length - 1]
        for (const [x, y] of poly) {
          if ((y > lat) !== (b > lat) && lon < x + (a - x) * (lat - y) / (b - y)) dedans = !dedans
          a = x
          b = y
        }
        return dedans
      })
      if (terre) points.push([lon, lat])
    }
  }
  return points
}
