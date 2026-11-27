import test from 'node:test';
import assert from 'node:assert/strict';
import { hasValidFileSignature } from '../src/utils/fileSignatures.js';

test('accepts actual PDF, JPEG, PNG and WebP file signatures', () => {
  assert.equal(hasValidFileSignature(Buffer.from('%PDF-1.7'), 'application/pdf'), true);
  assert.equal(hasValidFileSignature(Buffer.from([0xff, 0xd8, 0xff, 0x10]), 'image/jpeg'), true);
  assert.equal(hasValidFileSignature(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), 'image/png'), true);
  assert.equal(hasValidFileSignature(Buffer.from('RIFF1234WEBPxxxx'), 'image/webp'), true);
});
test('rejects a PDF with a forged image MIME type', () => {
  assert.equal(hasValidFileSignature(Buffer.from('%PDF-1.7'), 'image/png'), false);
});
