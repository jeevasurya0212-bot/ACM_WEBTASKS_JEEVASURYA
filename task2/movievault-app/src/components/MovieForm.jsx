function MovieForm({ movie, setMovie, onSubmit, isEditing }) {
  return (
    <form className="movie-form" onSubmit={onSubmit}>
      <input
        type="text"
        placeholder="Enter movie name..."
        value={movie}
        onChange={(e) => setMovie(e.target.value)}
      />

      <button type="submit">
        {isEditing ? "Update Movie" : "Add Movie"}
      </button>
    </form>
  );
}

export default MovieForm;