import { App, PluginSettingTab, Setting } from 'obsidian';
import ListSplitterPlugin from './main';

export interface PluginSettings {
	gap: number;
}

export const DEFAULT_SETTINGS: PluginSettings = {
	gap: 20,
};

export class ListSplitterSettingTab extends PluginSettingTab {
	plugin: ListSplitterPlugin;

	constructor(app: App, plugin: ListSplitterPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display(): void {
		const { containerEl } = this;
		containerEl.empty();

		new Setting(containerEl)
			.setName('Gap between cards')
			.setDesc('Vertical space (in pixels) between cards when splitting a list.')
			.addText(text =>
				text
					.setPlaceholder('20')
					.setValue(String(this.plugin.settings.gap))
					.onChange(async value => {
						const num = parseInt(value, 10);
						if (!isNaN(num) && num >= 0) {
							this.plugin.settings.gap = num;
							await this.plugin.saveSettings();
						}
					})
			);
	}
}
