import test from 'node:test';
import assert from 'node:assert/strict';
import {
  READER_SIZE_KEY,
  DEFAULT_READER_SIZE,
  readReaderSize,
  writeReaderSize
} from '../public/readersize.js';

class MemStore {
  constructor() { this.values = new Map(); }
  getItem(key) { return this.values.has(key) ? this.values.get(key) : null; }
  setItem(key, value) { this.values.set(key, String(value)); }
}

test('reader size defaults to one-third when nothing was chosen', () => {
  assert.equal(DEFAULT_READER_SIZE, 'threecol');
  assert.equal(readReaderSize(new MemStore()), 'threecol');
});

test('all three user-selectable reader sizes round-trip through localStorage', () => {
  const storage = new MemStore();
  for (const size of ['threecol', 'wide', 'full']) {
    assert.equal(writeReaderSize(size, storage), true);
    assert.equal(storage.getItem(READER_SIZE_KEY), size);
    assert.equal(readReaderSize(storage), size);
  }
});

test('missing, unknown and non-string stored values fall back to one-third', () => {
  const storage = new MemStore();
  for (const bad of [null, '', 'twocol', 'FULL', '0', 'garbage']) {
    storage.values.set(READER_SIZE_KEY, bad);
    assert.equal(readReaderSize(storage), 'threecol');
  }
});

test('invalid writes are ignored instead of destroying the saved choice', () => {
  const storage = new MemStore();
  writeReaderSize('wide', storage);
  assert.equal(writeReaderSize('twocol', storage), false);
  assert.equal(writeReaderSize(undefined, storage), false);
  assert.equal(readReaderSize(storage), 'wide');
});

test('unavailable storage is harmless for both reading and writing', () => {
  const storage = {
    getItem() { throw new Error('denied'); },
    setItem() { throw new Error('denied'); }
  };
  assert.equal(readReaderSize(storage), 'threecol');
  assert.equal(writeReaderSize('full', storage), false);
});
