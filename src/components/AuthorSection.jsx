import { useState } from "react";
import { ProgressPill } from "./ProgressPill.jsx";
import { SeriesSection } from "./SeriesSection.jsx";
import { authorProgress } from "../lib/helpers.js";

// One collapsible block per author, containing every series of theirs -
// this replaced the old per-genre grouping.
export function AuthorSection({
  author, editMode,
  onToggleBook, onToggleReading, onDeleteBook, onDeleteSeries, onAddBook, onEditBook, onEditSeries,
  forceOpen, seriesForceOpenIds,
}) {
  const [manuallyOpen, setManuallyOpen] = useState(false);
  const open = forceOpen || manuallyOpen;
  const { read, total } = authorProgress(author);

  return (
    <div style={{ marginBottom: 4 }}>
      {/* Header */}
      <div className="rt-genre-toggle" onClick={() => setManuallyOpen(o => !o)} style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "12px 14px",
        background: "#ffffff",
        border: "1px solid #dde2ec",
        borderLeft: "3px solid #2d4a7a",
        borderRadius: "0 4px 4px 0",
        cursor: "pointer",
        transition: "opacity 0.12s",
        marginBottom: 2,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, flex: 1 }}>
          <span style={{
            fontSize: 13, color: "#2d4a7a99",
            transform: open ? "rotate(90deg)" : "none",
            transition: "transform 0.15s", flexShrink: 0,
          }}>{"▶"}</span>
          <div>
            <h2 style={{
              margin: 0, fontSize: 17, fontWeight: 700,
              fontFamily: "'Playfair Display', Georgia, serif",
              color: "#1c3a66", letterSpacing: 0.5,
            }}>{author.name}</h2>
            <div style={{
              fontSize: 11, color: "#5b6478",
              fontFamily: "'JetBrains Mono', monospace", marginTop: 2,
            }}>
              {author.series.length} series
            </div>
          </div>
        </div>
        <ProgressPill read={read} total={total} />
      </div>

      {/* Series list */}
      {open && (
        <div className="rt-fade" style={{
          marginLeft: 12, borderLeft: "1px solid #d8dce6", marginBottom: 6,
        }}>
          {author.series.map(s => (
            <SeriesSection
              key={s.id} series={s}
              editMode={editMode}
              onToggleBook={onToggleBook}
              onToggleReading={onToggleReading}
              onDeleteBook={onDeleteBook}
              onDeleteSeries={onDeleteSeries}
              onAddBook={onAddBook}
              onEditBook={onEditBook}
              onEditSeries={onEditSeries}
              forceOpen={seriesForceOpenIds?.has(s.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
