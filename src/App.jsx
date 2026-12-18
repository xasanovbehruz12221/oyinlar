import GameCard from './GameCard.jsx'

const games = [
  { id: 1, name: 'Brawl Stars', emoji: '🥊', players: '100M+', genre: 'Action' },
  { id: 2, name: 'Minecraft', emoji: '⛏️', players: '170M+', genre: 'Sandbox' },
  { id: 3, name: 'Among Us', emoji: '🚀', players: '10', genre: 'Party' },
  { id: 4, name: 'PUBG Mobile', emoji: '🔫', players: '100', genre: 'Shooter' },
  { id: 5, name: 'FIFA', emoji: '⚽', players: '22', genre: 'Sport' },
  { id: 6, name: 'Subway Surfers', emoji: '🏃', players: '1', genre: 'Arcade' },
  { id: 7, name: 'Clash Royale', emoji: '👑', players: '2', genre: 'Strategy' },
]

export default function App() {
  return (
    <div>
      <h1 className="title">Sevimli o'yinlarim</h1>
      <div className="games-grid">
        {games.map((g) => (
          <GameCard key={g.id} {...g} />
        ))}
      </div>
    </div>
  )
}
