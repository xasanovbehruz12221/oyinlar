import { useEffect, useState } from 'react'

export default function GameCard({ name, emoji, rating, genre, players }) {
  const [likes, setLikes] = useState(0)
  const [sevimli, setSevimli] = useState(false)

  useEffect(() => {
    document.title = `${likes} like`
  }, [likes])

  useEffect(() => {
    console.log('Kartochka chiqdi')
  }, [])

  return (
    <div className="game-card">
      <div className="game-emoji">{emoji}</div>
      <h3 className="game-title">{name}</h3>
      <p className="game-genre">Janr: {genre}</p>
      <p className="game-players">O‘yinchilar: {players}</p>
      <p className="game-rating">⭐ {rating}</p>

      <div className="game-actions">
        <button
          type="button"
          className="like-btn"
          onClick={() => setLikes((prev) => prev + 1)}
        >
          👍 {likes}
        </button>

        <button
          type="button"
          className={sevimli ? 'fav-btn active' : 'fav-btn'}
          onClick={() => setSevimli((prev) => !prev)}
        >
          ⭐ Sevimli
        </button>
      </div>
    </div>
  )
}