import BaseView from "./BaseView";

export default class BondInputView extends BaseView {
    constructor() {
        super();
        this._selectors = {id: [
            "boxInputBond",
            "bondFrom",
            "bondTo",
            "bondType",
            "bondLabel",
            "bondStart",
            "bondEnd",
            "saveBond",
            "deleteBond",
        ]};
    }
}
