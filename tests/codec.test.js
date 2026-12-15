import assert from 'node:assert/strict';
import { QUESTIONS } from '../src/data/questions.js';
import { encodeSubmission, decodeSubmission, computeCompatibility } from '../src/utils/codec.js';

assert.equal(QUESTIONS.length, 40, 'Must contain exactly 40 questions');

const allSetuju = Object.fromEntries(QUESTIONS.map((q) => [q.id, 'setuju']));
const mixed = Object.fromEntries(
  QUESTIONS.map((q, i) => [q.id, i < 20 ? 'setuju' : i < 30 ? 'belum' : 'tidak'])
);

// Minimal key (default name, no essay) MUST be exactly 20 digits
const shortCode = encodeSubmission({ name: 'Pihak 1', answers: allSetuju, essay: '' });
assert.match(shortCode, /^\d{20}$/, 'Minimal key must be exactly 20 digits');
const shortDecoded = decodeSubmission(shortCode);
assert.equal(shortDecoded.name, 'Pihak 1');
assert.equal(shortDecoded.essay, '');
assert.deepEqual(shortDecoded.answers, allSetuju);

// Round-trip encode/decode with name + emoji + essay
const code = encodeSubmission({
  name: 'Nadia 💕',
  answers: mixed,
  essay: 'Aku ingin kita lebih sering ngobrol santai tanpa HP.',
});
assert.match(code, /^\d+$/, 'Key must contain digits only (0-9)');

const decoded = decodeSubmission(code);
assert.equal(decoded.name, 'Nadia 💕');
assert.equal(decoded.essay, 'Aku ingin kita lebih sering ngobrol santai tanpa HP.');
assert.deepEqual(decoded.answers, mixed);

// Invalid key errors
assert.throws(() => decodeSubmission(''), /belum diisi/);
assert.throws(() => decodeSubmission('RH1-abc123'), /angka saja/);
assert.throws(() => decodeSubmission('12345'), /belum lengkap/);
assert.throws(() => decodeSubmission('9'.repeat(20)), /tidak valid/);

// Exact scoring math
const perfect = computeCompatibility(allSetuju, allSetuju);
assert.equal(perfect.score, 100);
assert.equal(perfect.sameCount, 40);

const partial = computeCompatibility(allSetuju, mixed);
assert.equal(partial.score, 63);
assert.equal(partial.sameCount, 20);
assert.equal(partial.discussCount, 10);
assert.equal(partial.diffCount, 10);

console.log('codec.test.js passed! Short numeric len:', shortCode.length, '| With essay len:', code.length);
