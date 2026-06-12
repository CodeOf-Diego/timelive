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
}
