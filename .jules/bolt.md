# Bolt journal

## 2026-12-13: Count albums without building album rows

The Tracks view only needs the number of distinct album IDs among the current matches. Counting IDs avoids collecting album artists, playlist sources and tracks, then sorting those lists on every render. The Albums view still uses its existing groups. Keep both paths keyed by `albumId`, including the fallback IDs assigned to untagged tracks in `buildLibrary`.
