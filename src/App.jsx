import { useState, useEffect } from "react";
import "./App.css";
import AnimeCard from "./component/AnimeCard";

function App() {
  const [animes, setAnimes] = useState([]);
  const [animeSeleccionado, setAnimeSeleccionado] = useState(null);

  useEffect(() => {
    const obtenerAnimes = async () => {
      try {
        const response = await fetch(
          "https://api.jikan.moe/v4/top/anime"
        );

        const datos = await response.json();

        const lista = datos.data.slice(0, 12);

        setAnimes(lista);
        setAnimeSeleccionado(lista[0]);
      } catch (error) {
        console.error("Error al obtener animes:", error);
      }
    };

    obtenerAnimes();
  }, []);

  return (
    <div className="app">
      <h1>🎌 Top Animes</h1>

      <div className="layout">

        <div className="detalle-anime">
          {animeSeleccionado && (
            <>
              <img
                src={
                  animeSeleccionado.images?.jpg?.large_image_url ||
                  animeSeleccionado.images?.jpg?.image_url
                }
                alt={animeSeleccionado.title}
              />

              <h2>{animeSeleccionado.title}</h2>

              <div className="info">
                <span>⭐ {animeSeleccionado.score}</span>
                <span>🎬 {animeSeleccionado.episodes} Episodios</span>
                <span>📅 {animeSeleccionado.year}</span>
                <span>📺 {animeSeleccionado.type}</span>
              </div>

              <div className="sinopsis">
                {animeSeleccionado.synopsis ||
                  "Sin sinopsis disponible"}
              </div>

              {animeSeleccionado.trailer?.embed_url && (
                <div className="trailer">
                  <h3>🎥 Tráiler Oficial</h3>

                  <iframe
                    src={animeSeleccionado.trailer.embed_url}
                    title={animeSeleccionado.title}
                    allowFullScreen
                  ></iframe>
                </div>
              )}
            </>
          )}
        </div>

        <div className="contenedor-animes">
          {animes.map((ani) => (
            <AnimeCard
              key={ani.mal_id}
              ani={ani}
              onSeleccionar={() =>
                setAnimeSeleccionado(ani)
              }
            />
          ))}
        </div>

      </div>
    </div>
  );
}

export default App;