import "./App.css";

export default function MessagePopup({ visible, onClose }) {
  if (!visible) return null;

  return (
    <div className="popup_overlay" onClick={onClose}>
      <div className="message_content" onClick={(e) => e.stopPropagation()}>
        <h2>Movie not found.</h2>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
