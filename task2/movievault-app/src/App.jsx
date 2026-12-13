import { useState } from "react";
import "./App.css";

import Header from "./components/Header";
import MovieForm from "./components/MovieForm";
import MovieList from "./components/MovieList";
import Notification from "./components/Notification";

function App() {
  const [movie, setMovie] = useState("");
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  // Show notification
  function showNotification(text, type) {
    setMessage(text);
    setMessageType(type);
  }

  // Add or Update Movie
  function handleSubmit(e) {
    e.preventDefault();

    if (movie.trim() === "") {
      showNotification("Please enter a movie name!", "error");
      return;
    }

    if (movie.trim().length > 80) {
      showNotification("Movie name cannot exceed 80 characters!", "error");
      return;
    }

    const movieName = movie.trim();

    const duplicate = movies.some(
      (item, index) =>
        item.toLowerCase() === movieName.toLowerCase() &&
        index !== editIndex
    );

    if (duplicate) {
      showNotification("This movie is already in your watchlist!", "error");
      return;
    }

    if (editIndex !== null) {
      const updatedMovies = [...movies];
      updatedMovies[editIndex] = movieName;

      setMovies(updatedMovies);
      setEditIndex(null);

      showNotification("Movie updated successfully!", "success");
    } else {
      setMovies([...movies, movieName]);

      showNotification("Movie added successfully!", "success");
    }

    setMovie("");
  }

  // Edit Movie
  function editMovie(index) {
    setMovie(movies[index]);
    setEditIndex(index);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  // Delete Movie
  function deleteMovie(index) {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${movies[index]}"?`
    );

    if (!confirmDelete) {
      return;
    }

    const updatedMovies = movies.filter(
      (item, i) => i !== index
    );

    setMovies(updatedMovies);

    if (editIndex === index) {
      setEditIndex(null);
      setMovie("");
    } else if (editIndex !== null && editIndex > index) {
      setEditIndex(editIndex - 1);
    }

    showNotification("Movie deleted successfully!", "success");
  }

  return (
    <div className="container">

      <Header />

      <Notification
        message={message}
        type={messageType}
      />

      <MovieForm
        movie={movie}
        setMovie={setMovie}
        onSubmit={handleSubmit}
        isEditing={editIndex !== null}
      />

      {/* Search Section */}
      <div className="search-section">
        <input
          type="text"
          placeholder="Search your watchlist..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <MovieList
        movies={movies}
        search={search}
        onEdit={editMovie}
        onDelete={deleteMovie}
      />

    </div>
  );
}

export default App;