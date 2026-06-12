import BaseController from "../modules/Controllers/BaseController";
import ElementInputView from "../views/ElementInput.view";
import ImageLoader from "../modules/ImageLoader/ImageLoader";
import { p } from "../Project";

export default class ElementInputController extends BaseController {
    constructor() {
        super();
        this.View = new ElementInputView();
    }

    static bind() {
        p.elementInput.controller.View.linkSelectors();
        p.elementInput.controller.View.saveElement.onClick(ElementInputController.onSave);
        p.elementInput.controller.View.deleteElement.onClick(ElementInputController.onDelete);
    }

    static onSave() {
        if (p.elementInput.controller.active) {
            p.elementInput.readVariables();
            p.elementInput.save();
            ImageLoader.addURL(p.elementInput.getImg(p.time));
            p.elementInput.unload();
            p.canvas.draw();
        }
    }

    static onDelete() {
        if (p.elementInput.controller.active && p.elementInput.ID !== 0) {
            p.elementInput.delete();
        }
    }
}
