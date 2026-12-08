// One-time additions to libraries that already exist in Firestore.
//
// INITIAL_DATA only seeds brand-new accounts, so new books added there
// never reach anyone who already has a saved library. Each patch below
// runs once per account: its id is recorded in `appliedPatches` on the
// library doc, so a book you later delete won't come back.
//
// A patch only adds books to a series it can find, and skips any book
// whose title is already in that series (so a book you added by hand
// isn't duplicated).
export const LIBRARY_PATCHES = [
  {
    id: "2026-12-orphan-x-11.5-and-12",
    matchSeries: (s) => s.id === "orphanX" || /orphan x/i.test(s.name || ""),
    books: [
      { id: "ox-11.5", bookNum: 11.5, title: "The Damage Man", read: false, released: true },
      { id: "ox-12", bookNum: 12, title: "Last Man Standing", read: false, released: false, releaseDate: "February 9, 2027" },
    ],
  },
];

// Returns the patched library, or null if nothing needed to change.
export function applyLibraryPatches(data) {
  const applied = new Set(data.appliedPatches || []);
  const pending = LIBRARY_PATCHES.filter((p) => !applied.has(p.id));
  if (pending.length === 0 || !Array.isArray(data.series)) return null;

  let series = data.series;
  pending.forEach((patch) => {
    series = series.map((s) => {
      if (!patch.matchSeries(s)) return s;
      const books = s.books || [];
      const have = new Set(books.map((b) => (b.title || "").trim().toLowerCase()));
      const haveIds = new Set(books.map((b) => b.id));
      const toAdd = patch.books
        .filter((b) => !have.has(b.title.toLowerCase()))
        .map((b) => (haveIds.has(b.id) ? { ...b, id: `${b.id}-${Math.random().toString(36).slice(2, 7)}` } : b));
      if (toAdd.length === 0) return s;
      return { ...s, books: [...books, ...toAdd].sort((a, b) => a.bookNum - b.bookNum) };
    });
    applied.add(patch.id);
  });

  return { ...data, series, appliedPatches: Array.from(applied) };
}
