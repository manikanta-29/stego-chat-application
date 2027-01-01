import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkImageSize } from './steganography.ts';

test('ordinary images and exact limits are accepted', () => {
  for (const pair of [[1, 1], [4000, 4000], [8192, 1], [1080, 1920]]) {
    assert.doesNotThrow(() => checkImageSize(...pair));
  }
});
test('invalid dimensions and oversized canvases are rejected', () => {
  for (const pair of [[0, 1], [-1, 3], [1.1, 1], [1, NaN], [Infinity, 1],
                      [4001, 4000], [1, 8193], [8193, 1]]) {
    assert.throws(() => checkImageSize(...pair), /megapixels/);
  }
});
