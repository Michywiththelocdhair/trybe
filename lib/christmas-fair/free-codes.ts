import "server-only";

/**
 * Free entry codes for Christmas Fair family tickets. A family who enters one
 * gets their ticket for £0 without going to Stripe. Each code can be used any
 * number of times; free tickets still count towards the family limit.
 *
 * Codes are matched ignoring capitals, spaces and punctuation, so "Notting
 * Hill" matches NOTTINGHILL and "Queen's Park" matches QUEENSPARK.
 *
 * Kept on the server only, so the list never reaches the browser.
 */
const FREE_ENTRY_CODES = [
  "MAXILLA",
  "GOLBORNE",
  "PORTOBELLO",
  "CLARE",
  "PAINTPOTS",
  "DOROTHY",
  "PATERSON",
  "AVONDALE",
  "BLANCH",
  "BEVINGTON",
  "CHEPSTOW",
  "NOTTINGHILL",
  "THOMAS",
  "MARYS",
  "COLVILLE",
  "BRUNEL",
  "BARLBY",
  "QUEENSPARK",
  "WILBERFORCE",
  "GROVEPARK",
  "LADBROKE",
  "MUMSKC",
  "TRYBE",
  "HOLMFIELD",
  "ANGELS",
  "CHARLES",
  "JONES",
  "PETITE",
  "PETERS",
  "OXFORD",
  "BASSETT",
  "ATWOOD",
  "PANGBOURNE",
  "ESSENDINE",
  "QPFHUB",
  "FRANCIS",
  "AVONDALEPARK",
  "WILSON",
  "KATHARINE",
  "MMSTS",
  "CLEMENT",
  "SAVIOURS",
  "LUKES",
  "NKLIB",
  "KENSAL",
  "WESTWAY",
  "VENTURE",
  "HASANIYA",
  "MANAAR",
  "MEANWHILE",
  "RUGBY",
  "BAY20",
  "LATYMER",
  "HARROW",
  "CJC",
  "NHMC",
  "PETERSNH",
  "WGCHURCH",
  "DALGARNO",
  "QPCC",
  "QPFOLK",
  "NCT",
  "LIGHTITUPFAIR",
] as const;

const CODES = new Set<string>(FREE_ENTRY_CODES);

export function normaliseFreeEntryCode(input: string): string {
  return input.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

/** The code as stored (e.g. "NOTTINGHILL"), or null if it isn't a valid code. */
export function matchFreeEntryCode(input: string | null | undefined): string | null {
  if (!input) return null;
  const code = normaliseFreeEntryCode(input);
  return CODES.has(code) ? code : null;
}
