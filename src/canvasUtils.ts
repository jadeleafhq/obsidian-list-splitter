import { ItemView, Plugin } from 'obsidian';
import { Canvas } from './types';

export function getCanvas(plugin: Plugin): Canvas | null {
	const view = plugin.app.workspace.getActiveViewOfType(ItemView);
	if (!view || view.getViewType() !== 'canvas') return null;
	return (view as unknown as { canvas?: Canvas }).canvas ?? null;
}
