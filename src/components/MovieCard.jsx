import "../css/MovieCard.css"
import { useMovieContext } from "../contexts/MovieContext"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faHeart as solidHeart } from "@fortawesome/free-solid-svg-icons"
import { faHeart as regularHeart } from "@fortawesome/free-regular-svg-icons"
import { Link } from "react-router-dom"

function MovieCard({ movie }) {
    const { isFavorite, addToFavorites, removeFromFavorites } = useMovieContext()
    const favorite = isFavorite(movie.id)

    function onFavoriteClick(e) {
        e.preventDefault() // link ochilmasligi uchun
        if (favorite) removeFromFavorites(movie.id)
        else addToFavorites(movie)
    }

    return (
        <Link to={`/movie/${movie.id}`} className="movie-card">
            <div className="movie-poster">
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title}
                />
                <div className="movie-overlay">
                    <button
                      className={`favorite-btn ${favorite ? "active" : ""}`}
                      onClick={onFavoriteClick}
                    >
                        <FontAwesomeIcon icon={favorite ? solidHeart : regularHeart} />
                    </button>
                </div>
            </div>
            <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.release_date?.split("-")[0]}</p>
                <p className="user-rating">⭐ {movie.vote_average?.toFixed(1)}</p>
            </div>
        </Link>
    )
}

export default MovieCard
