import BaseController from "../modules/Controllers/BaseController";
import BondInputView from "../views/BondInput.view";
import { p } from "../Project";

export default class BondInputController extends BaseController {
    constructor() {
        super();
        this.View = new BondInputView();
    }

    static bind() {
        p.bondInput.controller.View.linkSelectors();
        p.bondInput.controller.View.saveBond.onClick(BondInputController.onSave);
        p.bondInput.controller.View.deleteBond.onClick(BondInputController.onDelete);
    }

    static onSave() {
        if (p.bondInput.controller.active) {
            const isEdit = p.bondInput.id !== null;
            p.bondInput.save();
            p.bondInput.unload();
            if (isEdit) {
                p.canvas.draw();
            } else {
                p.canvas.addBond(p.bonds.length - 1);
            }
        }
    }

    static onDelete() {
        if (p.bondInput.controller.active) {
            p.bondInput.deleteBond();
        }
    }
}
