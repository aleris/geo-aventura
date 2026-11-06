// Transient page state survives refresh in this tab, without leaking between profiles.
const KEY = 'geoaventura:session:v1';
let memory;

function data() {
  if (memory) return memory;
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY));
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) return memory = saved;
  } catch { /* unavailable or corrupt storage */ }
  return memory = {};
}

export function readPage(key) { return data()[key] ?? null; }

export function savePage(key, value) {
  data()[key] = value;
  try { sessionStorage.setItem(KEY, JSON.stringify(data())); } catch { /* keep state in memory */ }
}

export function clearProfile(profileId) {
  for (const key of Object.keys(data())) if (key.startsWith(`${profileId}/`)) delete data()[key];
  try { sessionStorage.setItem(KEY, JSON.stringify(data())); } catch { /* keep state in memory */ }
}
