// lib/tracking.ts
//
// Captures ad click IDs from the URL on first landing and stores them for later
// attribution (e.g. when the customer reaches LipwaHub checkout).

const FB_KEY = "ve_fbclid";
const G_KEY = "ve_gclid";

export function captureClickIds() {
  if (typeof window === "undefined") return;
  try {
    const params = new URLSearchParams(window.location.search);
    const fbclid = params.get("fbclid");
    const gclid = params.get("gclid");
    if (fbclid) window.localStorage.setItem(FB_KEY, fbclid);
    if (gclid) window.localStorage.setItem(G_KEY, gclid);
  } catch {
    /* storage blocked (private mode) */
  }
}

export function getStoredClickIds(): {
  fbclid: string | null;
  gclid: string | null;
} {
  if (typeof window === "undefined") return { fbclid: null, gclid: null };
  try {
    return {
      fbclid: window.localStorage.getItem(FB_KEY),
      gclid: window.localStorage.getItem(G_KEY),
    };
  } catch {
    return { fbclid: null, gclid: null };
  }
}
