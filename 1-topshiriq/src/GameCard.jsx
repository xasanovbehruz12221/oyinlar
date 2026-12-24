export default function GameCard({ name, emoji, rating }) {
  return (
    <article className="game-card">
      <span className="game-emoji" aria-hidden="true">
        {emoji}
      </span>
      <h2>{name}</h2>
      <p className="game-rating">⭐ {rating.toFixed(1)}</p>
    </article>
  )
}
