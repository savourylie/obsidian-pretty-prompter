import { App, Editor, MarkdownView, Modal, Notice, Plugin, PluginSettingTab, Setting } from 'obsidian';

export default class PrettyPrompterPlugin extends Plugin {
	async onload() {
		// This creates an icon in the left ribbon.
		const ribbonIconEl = this.addRibbonIcon('sparkles', 'Pretty Prompter', (evt: MouseEvent) => {
			// Called when the user clicks the icon.
			new Notice('Optimizing document...');

			const activeView = this.app.workspace.getActiveViewOfType(MarkdownView);
			if (activeView) {
				const editor = activeView.editor;
				const content = editor.getValue();
				editor.setValue(content + " - Optimized");
			}
		});
		// Perform additional things with the ribbon
		ribbonIconEl.addClass('my-plugin-ribbon-class');
	}

	onunload() {

	}
}
