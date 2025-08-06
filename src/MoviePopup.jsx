import "./App.css";

export default function MoviePopup({ visible, onClose, movieData }) {
  if (!visible) return null;

  return (
    <div className="popup_overlay" onClick={onClose}>
      <div className="popup_content" onClick={(e) => e.stopPropagation()}>
        <div className="popup_lr">
          <div className="popup_left">
            <h2>{movieData.Title}</h2>
            <p>
              <strong>Year:</strong> {movieData.Year}
            </p>
            <p>
              <strong>Director:</strong> {movieData.Director}
            </p>
            <p>
              <strong>imdb Rating:</strong> {movieData.imdbRating}
            </p>
            <p>
              <strong>Plot:</strong> {movieData.Plot}
            </p>
          </div>
          <div className="popup_right">
            <img src={movieData.Poster} alt={movieData.Title} />
          </div>
        </div>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
