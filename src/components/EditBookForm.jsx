import { useState } from "react";
import { inputStyle, btnStyle } from "../styles/sharedStyles.js";

// Lets you fix up an existing book's title, number, read state, or
// release info - e.g. flipping "unreleased" to released once a book
// actually comes out, or correcting a typo.
export function EditBookForm({ book, onSave, onCancel }) {
  const [title, setTitle] = useState(book.title);
  const [bookNum, setBookNum] = useState(String(book.bookNum));
  const [read, setRead] = useState(!!book.read);
  const [unreleased, setUnreleased] = useState(!book.released);
  const [releaseDate, setReleaseDate] = useState(book.releaseDate || "");

  const submit = () => {
    if (!title.trim()) return;
    const updates = {
      title: title.trim(),
      bookNum: parseFloat(bookNum) || 0,
      read: unreleased ? false : read,
      released: !unreleased,
    };
    // Only set releaseDate when it's actually meaningful - leaving it
    // out entirely (rather than setting it to undefined) keeps Firestore
    // happy, since it rejects explicit undefined field values.
    if (unreleased) updates.releaseDate = releaseDate;
    onSave(book.id, updates);
  };

  return (
    <div className="rt-fade" style={{
      padding: "10px 14px 10px 36px",
      background: "#ffffff",
      borderBottom: "1px solid #dde2ec",
      display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center",
    }}>
      <input value={bookNum} onChange={e => setBookNum(e.target.value)} placeholder="#"
        style={{ ...inputStyle, width: 44 }} />
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title"
        style={{ ...inputStyle, flex: 1, minWidth: 140 }}
        onKeyDown={e => e.key === "Enter" && submit()} />
      <label style={{ fontSize: 12, color: "#5b6478", display: "flex", alignItems: "center", gap: 4 }}>
        <input type="checkbox" checked={unreleased} onChange={e => setUnreleased(e.target.checked)} />
        Unreleased
      </label>
      {unreleased ? (
        <input value={releaseDate} onChange={e => setReleaseDate(e.target.value)}
          placeholder="Release (e.g. Jul 2026)" style={{ ...inputStyle, width: 130 }} />
      ) : (
        <label style={{ fontSize: 12, color: "#5b6478", display: "flex", alignItems: "center", gap: 4 }}>
          <input type="checkbox" checked={read} onChange={e => setRead(e.target.checked)} />
          Read
        </label>
      )}
      <button onClick={submit} style={btnStyle("#2d4a7a", "#eef0f4")}>Save</button>
      <button onClick={onCancel} style={btnStyle("#5b6478", "#eef0f4")}>Cancel</button>
    </div>
  );
}
