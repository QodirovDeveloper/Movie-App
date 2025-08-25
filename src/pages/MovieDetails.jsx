import { useParams } from "react-router-dom"
import { useEffect, useState } from "react"

const API_KEY = "508d98d6c5b9b300e6a5f07a6efa5e83"
const BASE_URL = "https://api.themoviedb.org/3"

function MovieDetails() {
  const { id } = useParams()
  const [movie, setMovie] = useState(null)
  const [videoKey, setVideoKey] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const res = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=en-US`)
        const data = await res.json()
        setMovie(data)

        // 🎥 Trailer chaqirish
        const videoRes = await fetch(`${BASE_URL}/movie/${id}/videos?api_key=${API_KEY}&language=en-US`)
        const videoData = await videoRes.json()
        const trailer = videoData.results.find(v => v.type === "Trailer" && v.site === "YouTube")
        if (trailer) setVideoKey(trailer.key)
      } catch (err) {
        setError("Failed to load movie details...")
      } finally {
        setLoading(false)
      }
    }
    fetchMovie()
  }, [id])

  if (loading) return <div className="loading">Loading...</div>
  if (error) return <div className="error-message">{error}</div>

  return (
    <div className="movie-details">
      <h2>{movie.title}</h2>
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
      />
      <p><strong>Release Date:</strong> {movie.release_date}</p>
      <p><strong>Rating:</strong> ⭐ {movie.vote_average?.toFixed(1)}</p>
      <p><strong>Overview:</strong> {movie.overview}</p>

      {/* 🎥 Trailer */}
      {videoKey && (
        <div className="trailer">
          <h3>Watch Trailer</h3>
          <iframe
            width="100%"
            height="400"
            src={`https://www.youtube.com/embed/${videoKey}`}
            title="YouTube trailer"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      )}
    </div>
  )
}

export default MovieDetails
