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
    }
    
    static addNewElement() {
        if (p.toolbox.active) {
            p.elementInput.new();
            p.elementInput.load();
        }
    }
}