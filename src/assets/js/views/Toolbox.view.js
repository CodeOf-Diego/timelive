import Utils from "../utils/Utils";
import BaseView from "./BaseView";

/**
 * @param {Utils} toolbox 
 * @param {Utils} newElement 
 * @param {Utils} newBond 
 */
export default class ToolboxView extends BaseView {

    /** Set up the class, listing the elements that will have interaction once binded */
    constructor() {
        super()
        this._selectors = {id:[
            "toolbox",
            "newElement",
            "newBond",
            "themeToggle",
            "shareProject",
        ]}
    }
}
