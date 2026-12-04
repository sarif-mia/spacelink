/**
 * Deterministic pseudo-random number in [0, 1) for a given seed.
 * Used for decorative layouts (stars, skyline) so they look random but stay
 * the same across re-renders instead of jumping on every state change.
 */
export function rand(seed) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}
