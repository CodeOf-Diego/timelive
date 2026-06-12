import { p } from "../Project";
import BaseController from "../modules/Controllers/BaseController";
import ToolboxView from "../views/Toolbox.view";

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

        const saved = localStorage.getItem('theme') ?? 'dark'
        document.documentElement.dataset.theme = saved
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
