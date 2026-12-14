import { useState, useEffect } from "react";
import "./App.css";

import Header from "./components/Header";
import MovieForm from "./components/MovieForm";
import MovieList from "./components/MovieList";
import Notification from "./components/Notification";

const API_URL = "https://movievault-backend-haku.onrender.com/movies";

function App() {
  const [movie, setMovie] = useState("");
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(true);

  // Show notification
  function showNotification(text, type) {
    setMessage(text);
    setMessageType(type);
  }

  // GET - Load movies from database
  async function fetchMovies() {
    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Failed to load movies");
      }

      const data = await response.json();
      setMovies(data);

    } catch (error) {
      console.error(error);
      showNotification("Unable to load movies!", "error");

    } finally {
      setLoading(false);
    }
  }

  // Load movies when application starts
  useEffect(() => {
    fetchMovies();
  }, []);

  // POST or PUT - Add or update movie
  async function handleSubmit(e) {
    e.preventDefault();

    if (movie.trim() === "") {
      showNotification("Please enter a movie name!", "error");
      return;
    }

    if (movie.trim().length > 80) {
      showNotification(
        "Movie name cannot exceed 80 characters!",
        "error"
      );
      return;
    }

    const movieName = movie.trim();

    const duplicate = movies.some(
      (item) =>
        item.title.toLowerCase() === movieName.toLowerCase() &&
        item.id !== editId
    );

    if (duplicate) {
      showNotification(
        "This movie is already in your watchlist!",
        "error"
      );
      return;
    }

    try {
      const isEditing = editId !== null;

      const response = await fetch(
        isEditing ? `${API_URL}/${editId}` : API_URL,
        {
          method: isEditing ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title: movieName,
            genre: "",
            status: "Planning",
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      await fetchMovies();

      showNotification(
        isEditing
          ? "Movie updated successfully!"
          : "Movie added successfully!",
        "success"
      );

      setMovie("");
      setEditId(null);

    } catch (error) {
      console.error(error);
      showNotification(error.message, "error");
    }
  }

  // Edit movie
  function editMovie(selectedMovie) {
    setMovie(selectedMovie.title);
    setEditId(selectedMovie.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  // DELETE - Remove movie
  async function deleteMovie(selectedMovie) {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${selectedMovie.title}"?`
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/${selectedMovie.id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to delete movie");
      }

      await fetchMovies();

      if (editId === selectedMovie.id) {
        setEditId(null);
        setMovie("");
      }

      showNotification(
        "Movie deleted successfully!",
        "success"
      );

    } catch (error) {
      console.error(error);
      showNotification(error.message, "error");
    }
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
        isEditing={editId !== null}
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

      {loading ? (
        <p className="empty-message">Loading movies...</p>
      ) : (
        <MovieList
          movies={movies}
          search={search}
          onEdit={editMovie}
          onDelete={deleteMovie}
        />
      )}

    </div>
  );
}

export default App;