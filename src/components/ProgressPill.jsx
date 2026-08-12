export function ProgressPill({ read, total, small }) {
  const allDone = read === total && total > 0;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: small ? 11 : 12,
      color: allDone ? "#3f7a52" : "#2d4a7a",
      background: allDone ? "#eaf5ea" : "#2d4a7a12",
      border: `1px solid ${allDone ? "#8fc498" : "#2d4a7a3a"}`,
      borderRadius: 4, padding: small ? "1px 6px" : "2px 8px",
      flexShrink: 0,
    }}>
      {read}/{total}
    </span>
  );
}
