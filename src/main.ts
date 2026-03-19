import { Plugin } from 'obsidian';
import { splitListCommand } from './commands/splitList';
import { mergeCardsCommand } from './commands/mergeCards';
import { PluginSettings, DEFAULT_SETTINGS, ListSplitterSettingTab } from './settings';

export default class ListSplitterPlugin extends Plugin {
	settings: PluginSettings;

	async onload() {
		await this.loadSettings();
		this.addSettingTab(new ListSplitterSettingTab(this.app, this));

		this.addCommand({
			id: 'split-list-into-cards',
			name: 'Split list into cards',
			callback: () => splitListCommand(this),
		});

		this.addCommand({
			id: 'merge-cards-into-list',
			name: 'Merge cards into list',
			callback: () => mergeCardsCommand(this),
		});
	}

	async loadSettings() {
		this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData() as Partial<PluginSettings>);
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}
}
