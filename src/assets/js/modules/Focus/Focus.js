import { p } from "../../Project";

export default class Focus {
    constructor() {
        this.focus = "menu";
    }

    static set(newFocus) {
        if (Focus.isValid(newFocus) && this.focus !== newFocus) {
            p.focus = newFocus;
            Focus.updateControllers();
        }
    }

    static get() {
        return p.focus;
    }

    static isValid(newFocus) {
        return [
            'main',
            'element',
            'bond',
            'settings',
            'menu'
        ].includes(newFocus)
    }

    static updateControllers() {
        switch (Focus.get()) {
            case 'main':
                p.toolbox.enable();
                p.settings.disable();
                break;
            case 'element':
            case 'bond':
                p.toolbox.enable();
                p.settings.disable();
                break;
            case 'settings':
                p.toolbox.disable();
                p.settings.enable();
                break;
            case 'menu':
                p.toolbox.disable();
                p.settings.disable();
                p.menu.enable();
                break;
        }
    }

}