export const inputStyle = {
  background: "#ffffff", border: "1px solid #c8cfdc", borderRadius: 4,
  color: "#1c2333", fontSize: 13, padding: "5px 8px",
  fontFamily: "'Source Serif 4', Georgia, serif",
};

export function btnStyle(border, bg) {
  return {
    background: bg, border: `1px solid ${border}`,
    color: border, borderRadius: 4, padding: "4px 12px",
    fontSize: 12, fontFamily: "'JetBrains Mono', monospace",
    letterSpacing: 0.5,
  };
}
