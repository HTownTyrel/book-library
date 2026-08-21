import { useState } from "react";
import { DISCOVER } from "../data/discoverData.js";
import { uniqueId } from "../lib/helpers.js";
import { btnStyle } from "../styles/sharedStyles.js";

// A suggestion counts as already in your library if a series with the
// same name and author already exists there - this is how the "Add to
// library" button knows to show "In library" instead, without needing
// any extra bookkeeping.
function isAlreadyAdded(suggestion, existingSeries) {
  return existingSeries.some((s) =>
    s.name.toLowerCase() === suggestion.series.toLowerCase() &&
    s.author.toLowerCase() === suggestion.author.toLowerCase()
  );
}

export function DiscoverSection({ existingSeries, onAddSeries }) {
  const [open, setOpen] = useState(false);
  const genreMap = { litRPG: "LitRPG / Fantasy", milThrill: "Military Thriller", polThrill: "Political / Religious Thriller" };

  // Turns a curated suggestion into a real series in your library. When
  // the suggestion carries a `titles` list, we materialize every book in
  // reading order (all unread, all released) so the whole series shows up
  // ready to check off - no manual entry. Suggestions without a titles
  // list (e.g. serialized web novels with no per-book breakdown) start
  // empty, ready for you to fill in yourself.
  const handleAdd = (s) => {
    const id = `s-${uniqueId()}`;
    const books = (s.titles || []).map((title, i) => ({
      id: `${id}-${uniqueId()}`,
      bookNum: i + 1,
      title,
      read: false,
      released: true,
    }));
    onAddSeries({ id, name: s.series, author: s.author, books });
  };

  return (
    <div style={{ marginTop: 32 }}>
      <div onClick={() => setOpen(o => !o)} style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "12px 14px",
        background: "#f7f0f6",
        border: "1px solid #e6d5e4",
        borderLeft: "3px solid #7a3d6b",
        borderRadius: "0 4px 4px 0",
        cursor: "pointer",
        opacity: 0.9,
      }}
        className="rt-genre-toggle"
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ color: "#7a3d6b99", transform: open ? "rotate(90deg)" : "none", transition: "transform 0.15s", fontSize: 13 }}>{"▶"}</span>
          <div>
            <h2 style={{ margin: 0, fontSize: 17, fontFamily: "'Playfair Display', Georgia, serif", color: "#5e2d52", fontWeight: 700 }}>
              Discover
            </h2>
            <div style={{ fontSize: 11, color: "#5b6478", fontFamily: "'JetBrains Mono', monospace", marginTop: 2 }}>
              curated suggestions based on your list
            </div>
          </div>
        </div>
        <span style={{ fontSize: 11, color: "#7a3d6b", fontFamily: "'JetBrains Mono', monospace", border: "1px solid #7a3d6b44", padding: "2px 8px", borderRadius: 4 }}>
          {Object.keys(DISCOVER).reduce((a, k) => a + DISCOVER[k].length, 0)} picks
        </span>
      </div>

      {open && (
        <div className="rt-fade" style={{ marginLeft: 12, borderLeft: "1px solid #d8dce6" }}>
          {Object.entries(DISCOVER).map(([key, suggestions]) => (
            <div key={key}>
              <div style={{
                padding: "8px 14px", fontSize: 12,
                fontFamily: "'JetBrains Mono', monospace",
                color: "#7a3d6b", background: "#f5f7fa",
                borderBottom: "1px solid #d8dce6", letterSpacing: 1,
                textTransform: "uppercase",
              }}>
                {genreMap[key]}
              </div>
              {suggestions.map((s, i) => {
                const added = isAlreadyAdded(s, existingSeries);
                return (
                  <div key={i} style={{
                    padding: "12px 16px",
                    borderBottom: "1px solid #e6e9f0",
                    background: i % 2 === 0 ? "#ffffff" : "#fdf9fb",
                  }}>
                    <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
                      <div style={{ fontSize: 15, fontFamily: "'Source Serif 4', Georgia, serif", color: "#2a3245", fontWeight: 600 }}>
                        {s.series}
                      </div>
                      <div style={{ display: "flex", gap: 8, flexShrink: 0, alignItems: "center" }}>
                        <span style={{
                          fontSize: 10, fontFamily: "'JetBrains Mono', monospace",
                          color: "#7a3d6b", border: "1px solid #7a3d6b44",
                          padding: "1px 6px", borderRadius: 3,
                        }}>{s.titles ? s.titles.length : s.books} books</span>
                      </div>
                    </div>
                    <div style={{ fontSize: 12, color: "#5b6478", fontFamily: "'JetBrains Mono', monospace", marginTop: 2 }}>
                      {s.author}
                    </div>
                    <div style={{ fontSize: 13, color: "#5b6478", marginTop: 6, fontFamily: "'Source Serif 4', Georgia, serif", fontStyle: "italic", lineHeight: 1.4 }}>
                      {s.desc}
                    </div>
                    <button
                      onClick={() => handleAdd(s)}
                      disabled={added}
                      style={{
                        ...btnStyle(added ? "#3f7a52" : "#7a3d6b", added ? "#eaf5ea" : "#f7f0f6"),
                        marginTop: 8, opacity: added ? 0.7 : 1,
                      }}
                    >
                      {added ? "✓ In library" : "+ Add to library"}
                    </button>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
