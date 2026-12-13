// node scripts/benchmark-album-count.mjs
// Measure the track-view count only, with two synthetic crate sizes.
import assert from 'node:assert/strict';
import * as library from '../js/library.js';

for (const size of [600, 24_000]) {
  const tracks = Array.from({ length: size }, (_, i) => ({
    albumId: `album-${i % (size / 6)}`,
    name: `Track ${i}`,
    artists: [`Artist ${i % 190}`],
    score: i % 13,
    sources: [0, 1, 2].slice(0, i % 3 + 1).map((n) => ({
      playlistId: `playlist-${(i + n) % 180}`,
      addedAt: `2021-01-${String(n + 1).padStart(2, '0')}T00:00:00Z`,
    })),
  }));
  const baseline = (xs) => library.groupAlbums(xs).length;
  const candidate = library.countAlbums;
  const expected = size / 6;
  const before = [], after = [];
  const repeat = size === 600 ? 50 : 5;
  function measure(fn) {
    const start = performance.now();
    for (let i = 0; i < repeat; i++) assert.equal(fn(tracks), expected);
    return (performance.now() - start) / repeat;
  }
  for (let i = -3; i < 21; i++) {
    let b, a;
    if (i % 2 === 0) { b = measure(baseline); a = measure(candidate); }
    else { a = measure(candidate); b = measure(baseline); }
    if (i >= 0) { before.push(b); after.push(a); }
  }
  const median = (xs) => xs.toSorted((a, b) => a - b)[10];
  console.log(JSON.stringify({ tracks: size, albums: expected, baselineMs: median(before), candidateMs: median(after) }));
}
