import BaseView from "./BaseView";

export default class ElementInputView extends BaseView {
    constructor() {
        super();
        this._selectors = {id: [
            "boxInputElement",
            "elementName",
            "elementDescription",
            "elementStart",
            "elementEnd",
            "elementImg",
            "saveElement",
            "deleteElement",
        ]}
    }
}
