const LINE_HEIGHT = 24;
const CARD_PADDING = 32;
const CHARS_PER_PX = 7.5;

export function estimateCardHeight(text: string, width: number): number {
	const charsPerLine = Math.floor(width / CHARS_PER_PX);
	const lines = text.split('\n').reduce((acc, line) => {
		return acc + Math.max(1, Math.ceil(line.length / charsPerLine));
	}, 0);
	return Math.max(60, lines * LINE_HEIGHT + CARD_PADDING);
}

export interface CanvasNode {
	text: string;
	x: number;
	y: number;
	width: number;
	height: number;
}

export interface Canvas {
	selection: Set<CanvasNode>;
	createTextNode(opts: {
		pos: { x: number; y: number };
		size: { width: number; height: number };
		text: string;
		save: boolean;
		focus: boolean;
	}): CanvasNode;
	removeNode(node: CanvasNode): void;
	requestSave(): void;
}
