import { useState } from "react";
import { uniqueId } from "../lib/helpers.js";
import { inputStyle, btnStyle } from "../styles/sharedStyles.js";

export function AddSeriesForm({ onAdd, onCancel }) {
  const [name, setName] = useState("");
  const [author, setAuthor] = useState("");
  const submit = () => {
    if (!name.trim() || !author.trim()) return;
    onAdd({ id: `s-${uniqueId()}`, name: name.trim(), author: author.trim(), books: [] });
    setName(""); setAuthor("");
  };
  return (
    <div className="rt-fade" style={{
      padding: "10px 14px", background: "#ffffff",
      borderBottom: "1px solid #dde2ec",
      display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center",
    }}>
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Series name"
        style={{ ...inputStyle, flex: 1, minWidth: 140 }}
        onKeyDown={e => e.key === "Enter" && submit()} />
      <input value={author} onChange={e => setAuthor(e.target.value)} placeholder="Author"
        style={{ ...inputStyle, flex: 1, minWidth: 120 }} />
      <button onClick={submit} style={btnStyle("#2d4a7a", "#eef0f4")}>Add Series</button>
      <button onClick={onCancel} style={btnStyle("#5b6478", "#eef0f4")}>Cancel</button>
    </div>
  );
}
