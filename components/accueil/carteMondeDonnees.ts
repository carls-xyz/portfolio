/*
 * Les données de la petite carte du monde de l'accueil (CarteMonde.tsx) : des contours de continents
 * très simplifiés, relevés à la main en [longitude, latitude], et le point de Paris. Projection
 * équirectangulaire dans un cadre de 200 × 100 : chaque axe a une échelle linéaire, ce qui garde
 * le calcul lisible et le point vérifiable (tests/carte-monde.test.mts).
 */
export const LARGEUR = 200
export const HAUTEUR = 100

type Position = readonly [lon: number, lat: number]

const arrondi = (n: number) => Math.round(n * 10) / 10

/** Longitude et latitude en degrés → coordonnées dans le cadre de la carte. */
export function projeter(lon: number, lat: number): { x: number; y: number } {
  return {
    x: arrondi(((lon + 180) / 360) * LARGEUR),
    y: arrondi(((90 - lat) / 180) * HAUTEUR),
  }
}

/** Un contour fermé, en attribut `d` de <path>. */
function tracer(points: readonly Position[]): string {
  return `${points.map(([lon, lat], i) => {
    const { x, y } = projeter(lon, lat)
    return `${i ? 'L' : 'M'}${x} ${y}`
  }).join('')}Z`
}

export const PARIS = projeter(2.35, 48.86)

export const CONTOURS: Record<string, readonly Position[]> = {
  'amérique du nord': [
    [-168, 66], [-156, 71], [-140, 70], [-125, 70], [-110, 68], [-95, 69], [-85, 70], [-82, 63],
    [-93, 58], [-83, 52], [-79, 54], [-77, 62], [-65, 60], [-56, 52], [-66, 45], [-70, 42],
    [-76, 35], [-81, 31], [-80, 26], [-83, 29], [-90, 30], [-97, 27], [-97, 21], [-91, 19],
    [-87, 21], [-88, 16], [-83, 11], [-77, 9], [-79, 7], [-85, 10], [-94, 16], [-105, 20], [-110, 23],
    [-114, 30], [-117, 33], [-124, 40], [-124, 48], [-135, 58], [-150, 60], [-158, 57], [-165, 61],
  ],
  'amérique du sud': [
    [-78, 8], [-72, 12], [-62, 10], [-52, 5], [-50, 0], [-35, -6], [-39, -14], [-41, -22],
    [-48, -26], [-57, -37], [-65, -41], [-68, -52], [-73, -52], [-74, -42], [-71, -30], [-70, -18],
    [-77, -12], [-81, -5], [-80, 1], [-77, 4],
  ],
  groenland: [
    [-55, 82], [-30, 83], [-18, 78], [-22, 70], [-40, 65], [-44, 60], [-52, 66], [-58, 75], [-70, 78],
  ],
  eurasie: [
    [-9, 37], [-9, 43], [-1, 44], [-4, 48], [3, 51], [8, 54], [5, 58], [5, 62],
    [14, 68], [25, 71], [40, 67], [44, 68], [60, 69], [70, 73], [90, 76], [105, 77],
    [115, 73], [140, 73], [160, 70], [179, 68], [179, 65], [170, 60], [163, 58], [156, 51],
    [156, 58], [143, 59], [135, 54], [141, 48], [130, 42], [127, 35], [122, 40], [118, 38],
    [122, 31], [119, 25], [110, 21], [108, 17], [109, 12], [105, 9], [100, 13], [103, 2],
    [98, 8], [97, 16], [91, 22], [80, 15], [78, 8], [73, 17], [72, 21], [67, 25],
    [57, 26], [50, 30], [51, 24], [59, 22], [52, 16], [43, 13], [35, 28], [35, 31],
    [36, 36], [28, 36], [26, 40], [23, 38], [20, 40], [13, 45], [18, 40], [16, 38],
    [12, 42], [9, 44], [3, 43], [0, 39], [-2, 37], [-5, 36],
  ],
  afrique: [
    [-6, 35], [10, 37], [11, 33], [20, 31], [32, 31], [35, 24], [39, 16], [43, 12],
    [51, 11], [42, -1], [39, -8], [40, -15], [35, -24], [31, -30], [26, -34], [19, -34],
    [15, -26], [12, -17], [13, -8], [9, 0], [9, 4], [4, 6], [-8, 4], [-13, 9],
    [-17, 15], [-16, 22], [-10, 29],
  ],
  australie: [
    [114, -22], [122, -18], [130, -12], [136, -12], [137, -16], [142, -11], [146, -19], [153, -26],
    [150, -37], [144, -38], [138, -35], [131, -31], [124, -33], [115, -34],
  ],
}

/** Les continents prêts à dessiner : un nom et un tracé fermé. Ni îles ni Antarctique, illisibles à cette taille. */
export const CONTINENTS = Object.entries(CONTOURS).map(([nom, points]) => ({ nom, d: tracer(points) }))
