import { useState, useEffect } from 'react'

export default function GameCard({ name, emoji, players, genre }) {
  const [likes, setLikes] = useState(0)
  const [favorite, setFavorite] = useState(false)

  useEffect(() => {
    document.title = `${likes} like`
  }, [likes])

  useEffect(() => {
    console.log('Kartochka chiqdi')
  }, [])

  return (
    <div className={favorite ? 'game-card is-favorite' : 'game-card'}>
      <div className="game-card__emoji">{emoji}</div>
      <h2 className="game-card__name">{name}</h2>
      <p className="game-card__genre">Janr: {genre}</p>
      <p className="game-card__players">O'yinchilar: {players}</p>
      <div className="game-card__buttons">
        <button className="like-btn" onClick={() => setLikes(likes + 1)}>
          👍 {likes}
        </button>
        <button
          className={favorite ? 'fav-btn active' : 'fav-btn'}
          onClick={() => setFavorite(!favorite)}
        >
          ⭐ Sevimli
        </button>
      </div>
    </div>
  )
}
