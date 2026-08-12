import { btnStyle } from "../styles/sharedStyles.js";

// A quick-glance summary of every book currently flagged "reading",
// across your whole library, so you don't have to hunt through authors
// and series to remember what you're in the middle of.
export function CurrentlyReadingBanner({ series, onFinish, onStop }) {
  const items = [];
  series.forEach((s) => {
    s.books.forEach((b) => {
      if (b.reading) items.push({ book: b, seriesId: s.id, seriesName: s.name, author: s.author });
    });
  });
  if (items.length === 0) return null;

  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{
        background: "#fdf3e8", border: "1px solid #eccfa0", borderLeft: "3px solid #b8752a",
        borderRadius: "0 4px 4px 0", padding: "10px 14px",
      }}>
        <div style={{ fontSize: 11, color: "#b8752a", fontFamily: "'JetBrains Mono', monospace", letterSpacing: 1, marginBottom: 4 }}>
          NOW READING
        </div>
        {items.map(({ book, seriesId, seriesName, author }, i) => (
          <div key={book.id} style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            gap: 8, padding: "8px 0", flexWrap: "wrap",
            borderTop: i === 0 ? "none" : "1px solid #f0ddc0",
          }}>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 14, fontFamily: "'Source Serif 4', Georgia, serif", color: "#5a4020" }}>
                {book.title}
              </div>
              <div style={{ fontSize: 11, color: "#8a7250", fontFamily: "'JetBrains Mono', monospace", marginTop: 1 }}>
                {seriesName} - {author}
              </div>
            </div>
            <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
              <button onClick={() => onFinish(seriesId, book.id)} style={btnStyle("#3f7a52", "#eaf5ea")}>Finished</button>
              <button onClick={() => onStop(seriesId, book.id)} style={btnStyle("#5b6478", "#eef0f4")}>Stop</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
