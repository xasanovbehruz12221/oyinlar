import GameCard from './GameCard.jsx'

export default function App() {
  return (
    <main className="app">
      <h1>Mening o‘yinlarim</h1>
      <div className="game-grid">
        <GameCard name="Minecraft" emoji="⛏️" rating={9.0} />
        <GameCard name="GTA V" emoji="🚗" rating={9.5} />
        <GameCard name="FIFA 25" emoji="⚽" rating={8.1} />
      </div>
    </main>
  )
}
