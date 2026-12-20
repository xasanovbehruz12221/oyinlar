function Card({ player }) {
  return (
    <div className="card">
      <img className="player-image" src={player.image} alt={player.name} />
      <div className="card-info">
        <h2>{player.name}</h2>
        <p>{player.team}</p>
      </div>
    </div>
  )
}

export default Card
