// The last reader size explicitly chosen with the size button or F / 2 keys.
// Layout changes made by navigation, Escape, or delivery code never write here.
export const READER_SIZE_KEY = 'riffleReaderSize';
export const DEFAULT_READER_SIZE = 'threecol';
const READER_SIZES = new Set(['threecol', 'wide', 'full']);

export function readReaderSize(storage = globalThis.localStorage) {
  try {
    const size = storage.getItem(READER_SIZE_KEY);
    if (READER_SIZES.has(size)) return size;
  } catch (_) { /* unavailable storage and bad values both use the default */ }
  return DEFAULT_READER_SIZE;
}

export function writeReaderSize(size, storage = globalThis.localStorage) {
  if (!READER_SIZES.has(size)) return false;
  try {
    storage.setItem(READER_SIZE_KEY, size);
    return true;
  } catch (_) { return false; }
}
