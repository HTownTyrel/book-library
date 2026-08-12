export function BookRow({ book, seriesId, onToggle, onToggleReading, editMode, onDelete, onEdit }) {
  const isUnreleased = !book.released;
  const canMarkReading = !isUnreleased && !book.read;
  return (
    <div className="rt-book-row" style={{
      display: "flex", alignItems: "center", gap: 10,
      padding: "7px 14px 7px 36px",
      borderBottom: "1px solid #e6e9f0",
      background: "transparent",
      transition: "background 0.12s",
    }}>
      <input
        type="checkbox"
        checked={!!book.read}
        disabled={isUnreleased}
        onChange={() => onToggle(seriesId, book.id)}
        style={{ width: 15, height: 15 }}
      />
      <span style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 10,
        color: "#9aa3b8",
        minWidth: 22,
        flexShrink: 0,
      }}>
        {book.bookNum % 1 === 0 ? `${book.bookNum}` : book.bookNum}
      </span>
      <span style={{
        fontSize: 15,
        fontFamily: "'Source Serif 4', Georgia, serif",
        color: book.read ? "#3f7a52" : isUnreleased ? "#7a8296" : "#1c2333",
        textDecoration: book.read ? "line-through" : "none",
        fontStyle: isUnreleased ? "italic" : "normal",
        flex: 1,
        lineHeight: 1.35,
      }}>
        {book.title}
        {isUnreleased && (
          <span style={{ fontSize: 12, color: "#9aa3b8", marginLeft: 8 }}>
            ({book.releaseDate})
          </span>
        )}
      </span>
      {canMarkReading && (
        <button
          onClick={() => onToggleReading(seriesId, book.id)}
          title={book.reading ? "Stop reading" : "Mark as currently reading"}
          style={{
            background: book.reading ? "#b8752a18" : "none",
            border: `1px solid ${book.reading ? "#b8752a" : "#c8cfdc"}`,
            color: book.reading ? "#b8752a" : "#5b6478",
            borderRadius: 3, padding: "1px 6px", fontSize: 10,
            fontFamily: "'JetBrains Mono', monospace", flexShrink: 0,
          }}
        >
          {book.reading ? "READING" : "START"}
        </button>
      )}
      {editMode && (
        <>
          <button onClick={() => onEdit(book.id)} style={{
            background: "none", border: "none",
            color: "#2d4a7a", fontSize: 12, padding: "0 4px",
            opacity: 0.7, transition: "opacity 0.1s",
          }} title="Edit book"
            onMouseOver={e => e.target.style.opacity = 1}
            onMouseOut={e => e.target.style.opacity = 0.7}
          >EDIT</button>
          <button onClick={() => onDelete(seriesId, book.id)} style={{
            background: "none", border: "none",
            color: "#a23b3b", fontSize: 14, padding: "0 4px",
            opacity: 0.6, transition: "opacity 0.1s",
          }} title="Delete book"
            onMouseOver={e => e.target.style.opacity = 1}
            onMouseOut={e => e.target.style.opacity = 0.6}
          >{"✕"}</button>
        </>
      )}
    </div>
  );
}
