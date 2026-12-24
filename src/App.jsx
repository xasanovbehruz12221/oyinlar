import { useEffect, useState } from 'react'
import GameCard from './GameCard.jsx'
import PostsCrud from './PostsCrud.jsx'
import UserCard from './UserCard.jsx'

const USERS_URL = 'https://jsonplaceholder.typicode.com/users'

const INITIAL_GAMES = [
  { id: 1, name: 'Counter-Strike 2', players: '5v5', emoji: '🔫', rating: 9.2, genre: 'Shooter', top: true },
  { id: 2, name: 'GTA V', players: '1-4', emoji: '🚗', rating: 9.5, genre: 'Action', top: true },
  { id: 3, name: 'FIFA 25', players: '1-4', emoji: '⚽', rating: 8.1, genre: 'Sport', top: false },
  { id: 4, name: 'Minecraft', players: '1-8', emoji: '⛏️', rating: 9.0, genre: 'Sandbox', top: true },
  { id: 5, name: 'God of War', players: '1', emoji: '🪓', rating: 9.4, genre: 'Action', top: false },
  { id: 6, name: 'Zelda', players: '1', emoji: '🗡️', rating: 9.6, genre: 'Adventure', top: true },
  { id: 7, name: 'Among Us', players: '4-10', emoji: '👽', rating: 7.8, genre: 'Party', top: false },
]

export default function App() {
  // --- O'yinlar CRUD holatlari ---
  const [games, setGames] = useState(INITIAL_GAMES)
  const [onlyTop, setOnlyTop] = useState(false)
  const [newName, setNewName] = useState('')
  const [formError, setFormError] = useState('')

  // --- API foydalanuvchilar holatlari ---
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [apiError, setApiError] = useState('')

  useEffect(() => {
    let cancelled = false

    async function loadUsers() {
      try {
        setLoading(true)
        setApiError('')

        const response = await fetch(USERS_URL)
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`)
        }
        const data = await response.json()

        if (!cancelled) {
          setUsers(data)
        }
      } catch (err) {
        console.error('Xato:', err)
        if (!cancelled) {
          setApiError(err.message)
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    loadUsers()
    return () => {
      cancelled = true
    }
  }, [])

  // O'yin qo'shish (push/splice YO'Q — spread ishlatiladi)
  function handleAddGame(e) {
    e.preventDefault()
    const trimmed = newName.trim()

    if (!trimmed) {
      setFormError("Bo'sh nom bilan o'yin qo'shilmaydi!")
      return
    }

    const yangiOyin = {
      id: Date.now(),
      name: trimmed,
      players: '1',
      emoji: '🎮',
      rating: 8.0,
      genre: 'Arcade',
      top: false,
    }

    setGames((prev) => [...prev, yangiOyin])
    setNewName('')
    setFormError('')
  }

  // O'yin nomini tahrirlash: map + spread
  function handleEdit(id) {
    const yangiNom = window.prompt("Yangi o'yin nomini kiriting:")
    if (!yangiNom || !yangiNom.trim()) return

    setGames((prev) =>
      prev.map((g) => (g.id === id ? { ...g, name: yangiNom.trim() } : g)),
    )
  }

  // Top belgisini almashtirish: map + spread
  function toggleTop(id) {
    setGames((prev) =>
      prev.map((g) => (g.id === id ? { ...g, top: !g.top } : g)),
    )
  }

  // Filtr faqat ko'rinishni o'zgartiradi, asl massiv tegilmaydi
  const visibleGames = onlyTop ? games.filter((g) => g.top) : games

  return (
    <div className="app">
      {/* ================= O'YINLAR BO'LIMI ================= */}
      <section>
        <h1>Mening o‘yinlarim</h1>

        <div className="controls">
          <form className="add-form" onSubmit={handleAddGame}>
            <input
              type="text"
              placeholder="Yangi o'yin nomi..."
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
            />
            <button type="submit" className="primary">
              ➕ Qo‘shish
            </button>
          </form>

          <button
            type="button"
            className={onlyTop ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setOnlyTop((prev) => !prev)}
          >
            {onlyTop ? '⭐ Faqat Top (yoqilgan)' : '☆ Faqat Top'}
          </button>
        </div>

        {formError && <p className="error">{formError}</p>}

        {visibleGames.length === 0 ? (
          <p className="empty">Hali o‘yin yo‘q</p>
        ) : null}

        <div className="game-grid">
          {games.map((game) => (
            <div
              key={game.id}
              className="game-wrapper"
              style={{ display: onlyTop && !game.top ? 'none' : undefined }}
            >
              <GameCard
                name={game.name}
                emoji={game.emoji}
                rating={game.rating}
                genre={game.genre}
                players={game.players}
              />
              <div className="game-crud">
                <button type="button" onClick={() => handleEdit(game.id)}>
                  ✏️ Tahrirlash
                </button>
                <button type="button" onClick={() => toggleTop(game.id)}>
                  {game.top ? '⭐ Top' : '☆ Top'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <hr className="divider" />

      {/* ================= FOYDALANUVCHILAR (API) BO'LIMI ================= */}
      <section>
        <h1>Foydalanuvchilar</h1>

        {loading && (
          <>
            <p className="status">Yuklanmoqda…</p>
            <div className="user-list">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="skeleton-card" />
              ))}
            </div>
          </>
        )}

        {!loading && apiError && (
          <p className="status error">Xato: {apiError}</p>
        )}

        {!loading && !apiError && (
          <>
            <p className="status">{users.length} ta foydalanuvchi</p>
            <div className="user-list">
              {users.map((user) => (
                <UserCard
                  key={user.id}
                  name={user.name}
                  email={user.email}
                  city={user.address?.city}
                />
              ))}
            </div>
          </>
        )}
      </section>

      <hr className="divider" />

      <PostsCrud />
    </div>
  )
}
