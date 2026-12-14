function MovieCard({ movie, onEdit, onDelete }) {

  return (
    <div className="movie-card">

      <h3>{movie.title}</h3>

      <p>Ready for your next movie night 🍿</p>

      <p>Status: {movie.status}</p>

      <div className="movie-actions">

        <button onClick={onEdit}>
          Edit
        </button>

        <button
          className="delete-btn"
          onClick={onDelete}
        >
          Delete
        </button>

      </div>

    </div>
  );
}

export default MovieCard;