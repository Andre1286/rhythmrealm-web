import assert from "node:assert/strict";
import test from "node:test";
import { preferredTrackIndex, rememberTrack } from "../src/lib/player-preferences.ts";

const tracks = [{ id: "coming-over-yesterday" }, { id: "find-your-way" }, { id: "track-1" }];

test("fresh visitor selects Find Your Way by ID without reordering the catalog", () => {
  assert.equal(tracks[preferredTrackIndex(tracks, () => null)].id, "find-your-way");
  assert.equal(tracks[0].id, "coming-over-yesterday");
});

test("returning visitor retains an explicit selection across catalog reordering", () => {
  let saved: string | null = null;
  rememberTrack("track-1", (value) => { saved = value; });
  const reordered = [tracks[2], tracks[1], tracks[0]];
  assert.equal(reordered[preferredTrackIndex(reordered, () => saved)].id, "track-1");
});

test("missing or malformed saved IDs fall back to the featured song", () => {
  for (const value of ["removed-song", "", "{invalid}", "0"]) {
    assert.equal(tracks[preferredTrackIndex(tracks, () => value)].id, "find-your-way");
  }
});

test("blocked storage does not break selection or remembering a track", () => {
  const blocked = () => { throw new Error("Storage is blocked"); };
  assert.equal(tracks[preferredTrackIndex(tracks, blocked)].id, "find-your-way");
  assert.doesNotThrow(() => rememberTrack("track-1", blocked));
});

test("a catalog without the featured track still selects an available track", () => {
  assert.equal(preferredTrackIndex([{ id: "other" }], () => null), 0);
  assert.equal(preferredTrackIndex([], () => null), 0);
});
