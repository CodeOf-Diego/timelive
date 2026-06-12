import { p } from "../Project";
import BaseController from "../modules/Controllers/BaseController";
import ToolboxView from "../views/Toolbox.view";
import Storage from "../utils/Storage";

export default class Toolbox extends BaseController{
    constructor() {
        super()
        this.View = new ToolboxView()
    }

    static bind() {
        p.toolbox.View.linkSelectors()
        p.toolbox.View.newElement.onClick(Toolbox.addNewElement)
        p.toolbox.View.newBond.onClick(Toolbox.addNewBond)
        p.toolbox.View.themeToggle.onClick(Toolbox.toggleTheme)
        p.toolbox.View.shareProject.onClick(Toolbox.share)

        const saved = localStorage.getItem('theme') ?? 'dark'
        document.documentElement.dataset.theme = saved
    }

    static showReadOnly() {
        p.toolbox.View.newElement.el.classList.add('hidden');
        p.toolbox.View.newBond.el.classList.add('hidden');
        p.toolbox.View.shareProject.el.classList.add('hidden');
        Toolbox.show();
    }

    static share() {
        const data = {
            settings: p.settings,
            project: { elements: p.elements, bonds: p.bonds, events: p.events }
        };
        const hash = Storage.encodeHash(data);
        const url = `${location.origin}${location.pathname}#${hash}`;
        navigator.clipboard.writeText(url).then(() => {
            const btn = p.toolbox.View.shareProject.el;
            const prev = btn.textContent;
            btn.textContent = '✓';
            setTimeout(() => { btn.textContent = prev; }, 1500);
        });
    }

    static addNewElement() {
        if (p.toolbox.active) {
            p.elementInput.new();
            p.elementInput.load();
        }
    }

    static addNewBond() {
        if (p.toolbox.active) {
            p.bondInput.new();
            p.bondInput.load();
        }
    }

    static toggleTheme() {
        const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
        document.documentElement.dataset.theme = next;
        localStorage.setItem('theme', next);
        p.canvas.applyTheme();
    }
}
