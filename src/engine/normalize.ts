/**
 * Candidate text answer normalization per specification:
 * - Unicode NFC
 * - Trim outer whitespace
 * - Lowercase (Italian locale safe)
 * - Normalize typographic apostrophes (‘ ’ ʼ ʹ `) -> straight ASCII apostrophe (')
 * - Collapse repeated whitespace to single spaces
 * - Normalize typographical whitespace around apostrophes (e.g. "un '", "un' " -> "un'")
 * - Ignore trailing sentence punctuation (. ! ? , ; :) while preserving trailing apostrophes (e.g. "un'", "dell'")
 * - Preserve accents and internal spelling strictly (e != è, si != sì, a != ha)
 */
export function normalizeTextAnswer(raw: string): string {
  if (typeof raw !== 'string') return '';
  let s = raw.normalize('NFC');
  // Normalize typographic apostrophes and single prime/backtick variants to straight apostrophe
  s = s.replace(/[\u2018\u2019\u201B\u02BC\u2032`]/g, "'");
  // Trim and collapse all whitespace (including NBSP)
  s = s.replace(/\s+/g, ' ').trim();
  // Strip trailing sentence punctuation (NEVER strip trailing apostrophe!)
  s = s.replace(/[.!?,;:]+$/g, '').trim();
  // Normalize typographical whitespace around apostrophes:
  // "un '" -> "un'", "dell' acqua" -> "dell'acqua", "l' università" -> "l'università"
  s = s.replace(/\s*'\s*/g, "'");
  // Lowercase using Italian locale
  s = s.toLocaleLowerCase('it-IT');
  return s;
}

/**
 * Count words in a writing response: whitespace-delimited tokens,
 * including contractions (e.g. "all'università", "d'italiano") as one word.
 */
export function countWords(raw: string): number {
  const trimmed = raw.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}
