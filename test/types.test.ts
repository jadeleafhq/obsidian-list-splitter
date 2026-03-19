import assert from 'node:assert/strict';
import { describe, it } from 'mocha';
import { estimateCardHeight } from '../src/types.js';

describe('estimateCardHeight', () => {
	it('returns minimum 60 for very short text', () => {
		assert.equal(estimateCardHeight('Hi', 200), 60);
	});

	it('increases height for multiline text', () => {
		const single = estimateCardHeight('Line one', 200);
		const multi = estimateCardHeight('Line one\nLine two\nLine three', 200);
		assert.ok(multi > single);
	});

	it('wraps long lines based on width', () => {
		const narrow = estimateCardHeight('A'.repeat(100), 100);
		const wide = estimateCardHeight('A'.repeat(100), 500);
		assert.ok(narrow > wide);
	});

	it('handles empty string without throwing', () => {
		assert.ok(estimateCardHeight('', 200) >= 60);
	});

	it('calculates correct height for a known value', () => {
		// width=750 => charsPerLine = floor(750/7.5) = 100
		// 'Hello' is 5 chars => 1 line => 1*24 + 32 = 56, clamped to 60
		assert.equal(estimateCardHeight('Hello', 750), 60);
	});
});
