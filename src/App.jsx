import React, { useState } from "react";
import "./App.css";
import MoviePopup from "./MoviePopup";
import MessagePopup from "./MessagePopup";

function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([null]);
  const [showPopup, setShowPopup] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

  const searchMovie = async () => {
    if (!query) return;
    const response = await fetch(
      `https://www.omdbapi.com/?apikey=5114ada4&t=${query}`
    );

    const data = await response.json();
    if (data.Response === "True") {
      setMovies([data]);
      setShowPopup(true); 
      setShowMessage(false);
    } else {
      setMovies([]);
      setShowPopup(false);
      setShowMessage(true);
    }
  };

  return (
    <>
      <div className="Search">
        <h1>Welcome to the Movie Site</h1>
        <input
          type="text"
          placeholder="Search for a movie..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button onClick={searchMovie}>Search</button>
      </div>

      <MoviePopup
        visible={showPopup}
        onClose={() => setShowPopup(false)}
        movieData={movies[0]}
      />

      <MessagePopup
        visible={showMessage}
        onClose={() => setShowMessage(false)}
        message="Movie not found."
      />
    </>
  );
}

export default App;
