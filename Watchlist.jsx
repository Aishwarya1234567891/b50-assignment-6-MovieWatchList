function Watchlist({ watchlist, onRemoveFromWatchlist }) {
  return (
    <aside className="watchlist-panel">
      <div className="watchlist-header">
        <h2>My Watchlist</h2>
        <span className="count-pill">{watchlist.length}</span>
      </div>

      {watchlist.length === 0 ? (
        <p className="empty-watchlist">
          Your watchlist is empty. Click &ldquo;Add to Watchlist&rdquo; on any movie card.
        </p>
      ) : (
        <ul className="watchlist-items">
          {watchlist.map((movie) => (
            <li key={movie.id} className="watchlist-item">
              <div>
                <p className="watchlist-title">{movie.title}</p>
                <p className="watchlist-sub">
                  {movie.genre} • {movie.year} • ★ {movie.rating}
                </p>
              </div>
              <button
                type="button"
                className="btn btn-remove"
                onClick={() => onRemoveFromWatchlist(movie.id)}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}

export default Watchlist;
