import { Notice, Plugin } from 'obsidian';
import { CanvasNode, estimateCardHeight } from '../types';
import { getCanvas } from '../canvasUtils';

export function mergeCardsCommand(plugin: Plugin): void {
	const canvas = getCanvas(plugin);
	if (!canvas) {
		new Notice('Open a Canvas file first');
		return;
	}

	if (canvas.selection.size < 2) {
		new Notice('Select at least 2 cards to merge');
		return;
	}

	const nodes = Array.from(canvas.selection) as CanvasNode[];
	const textNodes = nodes.filter(n => n.text !== undefined && n.text !== null);

	if (textNodes.length < 2) {
		new Notice('Select at least 2 text cards to merge');
		return;
	}

	// Sort top-to-bottom, then left-to-right
	textNodes.sort((a, b) => a.y !== b.y ? a.y - b.y : a.x - b.x);

	const anchor = textNodes[0]!;
	const mergedText = textNodes.map(n => `- ${n.text.trim()}`).join('\n');

	const mergedHeight = estimateCardHeight(mergedText, anchor.width);

	textNodes.forEach(n => canvas.removeNode(n));

	canvas.createTextNode({
		pos: { x: anchor.x, y: anchor.y },
		size: { width: anchor.width, height: mergedHeight },
		text: mergedText,
		save: false,
		focus: false,
	});

	canvas.requestSave();
}
