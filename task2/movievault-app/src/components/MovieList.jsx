import MovieCard from "./MovieCard";

function MovieList({ movies, search, onEdit, onDelete }) {

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="movie-list">

      <h2>My Watchlist</h2>

      {movies.length === 0 ? (
        <p className="empty-message">
          Your watchlist is empty. Add your first movie! 🍿
        </p>
      ) : filteredMovies.length === 0 ? (
        <p className="empty-message">
          No movies found. Try another search!
        </p>
      ) : (
        <div className="movie-grid">

          {filteredMovies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onEdit={() => onEdit(movie)}
              onDelete={() => onDelete(movie)}
            />
          ))}

        </div>
      )}

    </section>
  );
}

export default MovieList;