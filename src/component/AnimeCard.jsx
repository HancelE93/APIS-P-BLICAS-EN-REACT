function AnimeCard({ ani, onSeleccionar }) {
  return (
    <div
      className="anime-card"
      onClick={onSeleccionar}
    >
      <img
        src={ani.images.jpg.image_url}
        alt={ani.title}
      />

      <div className="anime-info">
        <h3>{ani.title}</h3>

        <p>⭐ {ani.score}</p>

        <p>🎬 {ani.episodes} episodios</p>
      </div>
    </div>
  );
}

export default AnimeCard;