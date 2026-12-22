// Version päivitysmerkki Anti-Backgammonista (src/versiomerkki.mjs) ja DG Androidista
// (VersionBadge.kt). Versio saa purppuran kehyksen, kun se on vaihtunut edellisen käynnin
// jälkeen, ja kehys jää kunnes muutosloki on avattu. Ensikäynti ei näytä merkkiä, koska uudelle
// pelaajalle kaikki on uutta. Palaava pelaaja tunnistetaan `visited`-avaimesta, jotta merkki
// näkyy jo siinä päivityksessä joka sen tuo.

export const SEEN_KEY = 'versionSeen';

/** Onko SemVer-versio a uudempi kuin b. @param {string} a @param {string} b */
export function newer(a, b) {
  const x = a.split('.').map(Number), y = b.split('.').map(Number);
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i];
  return false;
}

/**
 * Näytetäänkö merkki ja mikä versio tallennetaan heti nähdyksi (null: ei mitään).
 * @param {string | null} seen @param {boolean} returning @param {string} current
 * @returns {{ unseen: boolean, save: string | null }}
 */
export function badgeState(seen, returning, current) {
  if (typeof seen === 'string') return { unseen: newer(current, seen), save: null };
  return returning ? { unseen: true, save: null } : { unseen: false, save: current };
}
