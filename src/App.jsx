import { useState } from 'react'
import GameCard from './GameCard.jsx'

const boshlangichOyinlar = [
  { id: 1, name: 'Minecraft', players: '1-8', emoji: '⛏️', genre: 'Sandbox', rating: 4.9, likes: 12, isFavorite: false },
  { id: 2, name: 'FIFA 25', players: '1-4', emoji: '⚽', genre: 'Sport', rating: 4.5, likes: 8, isFavorite: false },
  { id: 3, name: 'GTA V', players: '1-30', emoji: '🚗', genre: 'Action', rating: 4.8, likes: 20, isFavorite: false },
  { id: 4, name: 'Counter-Strike 2', players: '2-10', emoji: '🔫', genre: 'Shooter', rating: 4.7, likes: 15, isFavorite: false },
  { id: 5, name: 'Among Us', players: '4-15', emoji: '👽', genre: 'Party', rating: 4.2, likes: 6, isFavorite: false },
  { id: 6, name: 'Roblox', players: '1-100', emoji: '🧱', genre: 'Sandbox', rating: 4.4, likes: 9, isFavorite: false },
  { id: 7, name: 'Fortnite', players: '1-100', emoji: '🏹', genre: 'Battle Royale', rating: 4.6, likes: 11, isFavorite: false },
]

function App() {
  const [games, setGames] = useState(boshlangichOyinlar)
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false)
  const [yangiNom, setYangiNom] = useState('')

  function handleLike(id) {
    setGames((prev) => prev.map((g) => (
      g.id === id ? { ...g, likes: g.likes + 1 } : g
    )))
  }

  function handleToggleFavorite(id) {
    setGames((prev) => prev.map((g) => (
      g.id === id ? { ...g, isFavorite: !g.isFavorite } : g
    )))
  }

  function handleEdit(id, nom) {
    setGames((prev) => prev.map((g) => (
      g.id === id ? { ...g, name: nom } : g
    )))
  }

  function handleAdd(event) {
    event.preventDefault()
    const name = yangiNom.trim()

    if (!name) return

    setGames((prev) => [
      ...prev,
      {
        id: prev.reduce((maxId, game) => Math.max(maxId, game.id), 0) + 1,
        name,
        players: '1',
        emoji: '🎮',
        genre: 'Boshqa',
        rating: 0,
        likes: 0,
        isFavorite: false,
      },
    ])
    setYangiNom('')
  }

  const korinadigan = showOnlyFavorites
    ? games.filter((g) => g.isFavorite === true)
    : games

  return (
    <main className="app">
      <h1>Mening o'yinlarim</h1>

      <div className="toolbar">
        <form className="add-game-form" onSubmit={handleAdd}>
          <label className="visually-hidden" htmlFor="new-game-name">Yangi o'yin nomi</label>
          <input
            id="new-game-name"
            value={yangiNom}
            onChange={(event) => setYangiNom(event.target.value)}
            placeholder="Yangi o'yin nomi"
          />
          <button className="add-btn" type="submit">Qo'shish</button>
        </form>
        <button
          type="button"
          onClick={() => setShowOnlyFavorites((v) => !v)}
          className={showOnlyFavorites ? 'filter-btn active' : 'filter-btn'}
          aria-pressed={showOnlyFavorites}
        >
          {showOnlyFavorites ? 'Barchasini ko\u2019rsatish' : 'Faqat Top'}
        </button>
      </div>

      {korinadigan.length === 0 ? (
        <p className="empty">Hali o'yin yo'q</p>
      ) : (
        <div className="grid">
          {korinadigan.map((g) => (
            <GameCard
              key={g.id}
              {...g}
              onLike={() => handleLike(g.id)}
              onToggleFavorite={() => handleToggleFavorite(g.id)}
              onEdit={(nom) => handleEdit(g.id, nom)}
            />
          ))}
        </div>
      )}
    </main>
  )
}

export default App
