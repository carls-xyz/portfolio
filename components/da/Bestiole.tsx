/* La bestiole du portfolio, en pixels de la couleur du texte. Décorative. */
export default function BestiolePixel({ taille = 48 }: { taille?: number }) {
  return (
    <svg width={taille} height={taille} viewBox="0 0 8 8" aria-hidden="true" shapeRendering="crispEdges" style={{ display: 'block' }}>
      <path
        fill="currentColor"
        d="M2 0h4v1H2zM1 1h6v1H1zM0 2h2v1H0zM3 2h2v1H3zM6 2h2v1H6zM0 3h8v2H0zM1 5h2v1H1zM5 5h2v1H5zM1 6h1v1H1zM6 6h1v1H6z"
      />
    </svg>
  )
}
