import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import MovieCard from './components/MovieCard';
import Watchlist from './components/Watchlist';
import './App.css';

const GENRES = ['All', 'Action', 'Comedy', 'Drama', 'Science-Fiction', 'Thriller'];
const API_URL = 'https://api.tvmaze.com/shows';

function App() {
  const [movies, setMovies] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    const fetchMovies = async () => {
      setLoading(true);
      setError('');

      try {
        const response = await axios.get(API_URL);
        if (!isMounted) return;

        const normalizedMovies = response.data.slice(0, 36).map((show) => ({
          id: show.id,
          title: show.name || 'Untitled',
          genre: show.genres?.[0] || 'Drama',
          year: show.premiered ? show.premiered.slice(0, 4) : 'N/A',
          rating: show.rating?.average ?? 'N/A',
        }));

        setMovies(normalizedMovies);
      } catch {
        if (isMounted) {
          setError('Failed to fetch movies from the public API. Please try again.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchMovies();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleAddToWatchlist = (movie) => {
    setWatchlist((prevWatchlist) => {
      const alreadyExists = prevWatchlist.some((item) => item.id === movie.id);
      if (alreadyExists) return prevWatchlist;
      return [...prevWatchlist, movie];
    });
  };

  const handleRemoveFromWatchlist = (movieId) => {
    setWatchlist((prevWatchlist) =>
      prevWatchlist.filter((movie) => movie.id !== movieId)
    );
  };

  const filteredMovies = useMemo(() => {
    if (selectedGenre === 'All') return movies;
    return movies.filter(
      (movie) => movie.genre.toLowerCase() === selectedGenre.toLowerCase()
    );
  }, [movies, selectedGenre]);

  const watchlistIds = useMemo(
    () => new Set(watchlist.map((movie) => movie.id)),
    [watchlist]
  );

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Movie Watchlist</h1>
        <p>The search is over! Let find the perfect movie to watch for free</p>
        <p>SHORTED BY GENRE </p>

      </header>

      <section className="filter-bar" aria-label="Genre filters">
        {GENRES.map((genre) => (
          <button
            key={genre}
            type="button"
            className={`filter-btn ${selectedGenre === genre ? 'active' : ''}`}
            onClick={() => setSelectedGenre(genre)}
          >
            {genre}
          </button>
        ))}
      </section>

      <main className="main-layout">
        <section className="catalog-section">
          {loading ? (
            <div className="status-box" role="status" aria-live="polite">
              <div className="spinner" />
              <p>Loading movies...</p>
            </div>
          ) : error ? (
            <div className="status-box error-box">
              <p>{error}</p>
            </div>
          ) : filteredMovies.length === 0 ? (
            <div className="status-box">
              <p>No movies found</p>
            </div>
          ) : (
            <div className="movie-grid">
              {filteredMovies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  title={movie.title}
                  genre={movie.genre}
                  year={movie.year}
                  rating={movie.rating}
                  isAdded={watchlistIds.has(movie.id)}
                  onAddToWatchlist={() => handleAddToWatchlist(movie)}
                />
              ))}
            </div>
          )}
        </section>

        <Watchlist
          watchlist={watchlist}
          onRemoveFromWatchlist={handleRemoveFromWatchlist}
        />
      </main>
    </div>
  );
}

export default App;
