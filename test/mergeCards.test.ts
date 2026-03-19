import assert from 'node:assert/strict';
import { describe, it } from 'mocha';
import { sortTopToBottom } from '../src/commands/mergeCards.js';
import type { CanvasNode } from '../src/types.js';

function node(x: number, y: number): CanvasNode {
	return { x, y, width: 200, height: 60, text: 'text' };
}

describe('sortTopToBottom', () => {
	it('sorts by y ascending', () => {
		const nodes = [node(0, 300), node(0, 100), node(0, 200)];
		nodes.sort(sortTopToBottom);
		assert.deepEqual(nodes.map(n => n.y), [100, 200, 300]);
	});

	it('breaks y ties by x ascending', () => {
		const nodes = [node(300, 0), node(100, 0), node(200, 0)];
		nodes.sort(sortTopToBottom);
		assert.deepEqual(nodes.map(n => n.x), [100, 200, 300]);
	});

	it('puts topmost-leftmost node first when mixed', () => {
		const a = node(50, 10);
		const b = node(10, 20);
		const c = node(30, 10);
		const nodes = [b, a, c];
		nodes.sort(sortTopToBottom);
		assert.deepEqual(nodes, [c, a, b]);
	});

	it('is stable for identical positions', () => {
		const a = node(5, 5);
		const b = node(5, 5);
		assert.equal(sortTopToBottom(a, b), 0);
	});
});
