import { useEffect } from 'react'

function GameCard({
  name,
  emoji,
  rating,
  genre,
  players,
  likes,
  isFavorite,
  onLike,
  onToggleFavorite,
  onEdit,
}) {
  useEffect(() => {
    console.log('Kartochka chiqdi')
  }, [])

  useEffect(() => {
    document.title = `${likes} like`
  }, [likes])

  function handleEdit() {
    const yangiNom = window.prompt('Yangi nom:', name)

    if (yangiNom?.trim()) {
      onEdit(yangiNom.trim())
    }
  }

  return (
    <article className={isFavorite ? 'game-card is-favorite' : 'game-card'}>
      <div className="emoji" aria-hidden="true">{emoji}</div>
      <h2>{name}</h2>
      <p className="meta">🎮 {genre}</p>
      <p className="meta">👥 {players} o'yinchi</p>
      <p className="meta">⭐ {rating}</p>

      <div className="actions">
        <button type="button" onClick={onLike}>👍 {likes}</button>
        <button
          type="button"
          onClick={onToggleFavorite}
          className={isFavorite ? 'fav active' : 'fav'}
        >
          {isFavorite ? '⭐ Sevimlidan olib tashlash' : '⭐ Sevimli'}
        </button>
        <button type="button" onClick={handleEdit} aria-label={`${name} nomini tahrirlash`}>
          ✏️
        </button>
      </div>
    </article>
  )
}

export default GameCard
