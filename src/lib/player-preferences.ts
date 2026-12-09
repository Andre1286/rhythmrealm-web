export const TRACK_PREFERENCE_KEY = "rhythm-realm:selected-track:v1";
export const DEFAULT_TRACK_ID = "find-your-way";

// Store only a catalog ID. Playback state and personal data are never persisted.
export function preferredTrackIndex(
  tracks: readonly { id: string }[],
  readPreference: () => string | null = () => window.localStorage.getItem(TRACK_PREFERENCE_KEY),
): number {
  let savedId: string | null = null;
  try { savedId = readPreference(); } catch { /* Storage may be disabled. */ }
  const savedIndex = savedId ? tracks.findIndex((track) => track.id === savedId) : -1;
  if (savedIndex >= 0) return savedIndex;
  return Math.max(0, tracks.findIndex((track) => track.id === DEFAULT_TRACK_ID));
}

export function rememberTrack(
  id: string,
  writePreference: (value: string) => void = (value) => window.localStorage.setItem(TRACK_PREFERENCE_KEY, value),
): void {
  try { writePreference(id); } catch { /* Playback must work without storage. */ }
}
