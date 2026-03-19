import assert from 'node:assert/strict';
import { describe, it } from 'mocha';
import { parseListItems } from '../src/commands/splitList.js';

describe('parseListItems', () => {
	it('parses dash-prefixed items', () => {
		const result = parseListItems('- Apple\n- Banana\n- Cherry');
		assert.deepEqual(result, ['Apple', 'Banana', 'Cherry']);
	});

	it('parses asterisk-prefixed items', () => {
		const result = parseListItems('* One\n* Two');
		assert.deepEqual(result, ['One', 'Two']);
	});

	it('parses bullet-prefixed items (•)', () => {
		const result = parseListItems('• Alpha\n• Beta');
		assert.deepEqual(result, ['Alpha', 'Beta']);
	});

	it('parses numbered items with dot', () => {
		const result = parseListItems('1. First\n2. Second\n3. Third');
		assert.deepEqual(result, ['First', 'Second', 'Third']);
	});

	it('parses numbered items with parenthesis', () => {
		const result = parseListItems('1) One\n2) Two');
		assert.deepEqual(result, ['One', 'Two']);
	});

	it('trims leading and trailing whitespace from items', () => {
		const result = parseListItems('-   Padded  ');
		assert.deepEqual(result, ['Padded']);
	});

	it('ignores non-list lines', () => {
		const result = parseListItems('Title\n- Item one\nsome prose\n- Item two');
		assert.deepEqual(result, ['Item one', 'Item two']);
	});

	it('returns empty array for plain text with no list items', () => {
		const result = parseListItems('Just a sentence.\nAnother sentence.');
		assert.deepEqual(result, []);
	});

	it('returns empty array for empty string', () => {
		assert.deepEqual(parseListItems(''), []);
	});

	it('handles mixed list styles', () => {
		const result = parseListItems('- Dash\n* Star\n1. Number');
		assert.deepEqual(result, ['Dash', 'Star', 'Number']);
	});
});
