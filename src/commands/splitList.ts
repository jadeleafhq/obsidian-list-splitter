import { Notice } from 'obsidian';
import { CanvasNode, estimateCardHeight } from '../types';
import { getCanvas } from '../canvasUtils';
import ListSplitterPlugin from '../main';

const LIST_ITEM_RE = /^\s*(?:[-*•]|\d+[.)]) +(.+)$/;

export function parseListItems(text: string): string[] {
	return text
		.split('\n')
		.map(line => {
			const match = LIST_ITEM_RE.exec(line);
			return match ? match[1]!.trim() : null;
		})
		.filter((item): item is string => item !== null);
}

export function splitListCommand(plugin: ListSplitterPlugin): void {
	const canvas = getCanvas(plugin);
	if (!canvas) {
		new Notice('Open a canvas file first');
		return;
	}

	if (canvas.selection.size !== 1) {
		new Notice('Select exactly one card');
		return;
	}

	const node = canvas.selection.values().next().value as CanvasNode;

	if (!node.text) {
		new Notice('Selected card has no text');
		return;
	}

	const items = parseListItems(node.text);
	if (items.length < 2) {
		new Notice('No list found in card (need at least 2 items)');
		return;
	}

	const { x, y, width } = node;
	canvas.removeNode(node);

	let offsetY = y;
	items.forEach(text => {
		const cardHeight = estimateCardHeight(text, width);
		canvas.createTextNode({
			pos: { x, y: offsetY },
			size: { width, height: cardHeight },
			text,
			save: false,
			focus: false,
		});
		offsetY += cardHeight + plugin.settings.gap;
	});

	canvas.requestSave();
}
