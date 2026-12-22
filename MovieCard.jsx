function MovieCard({ title, genre, year, rating, isAdded, onAddToWatchlist }) {
  return (
    <article className="movie-card">
      <div className="movie-card-header">
        <h3 className="movie-title">{title}</h3>
        <span className="movie-rating">★ {rating}</span>
      </div>

      <div className="movie-meta">
        <span className="badge">{genre}</span>
        <span className="movie-year">{year}</span>
      </div>

      <button
        type="button"
        className={`btn ${isAdded ? 'btn-added' : 'btn-primary'}`}
        onClick={onAddToWatchlist}
        disabled={isAdded}
      >
        {isAdded ? 'Added' : 'Add to Watchlist'}
      </button>
    </article>
  );
}

export default MovieCard;
