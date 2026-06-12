import { p } from "../Project";
import BaseController from "../modules/Controllers/BaseController";
import Storage from "../utils/Storage";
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




    
    /** Load the existing projects from local storage */
    static readFromMemory() {
        return localStorage.getItem('projects');
    }

    /** Shows the menu of the app */
    /* static show() {
        // Reads and displays a list of the existing projects 
        let projects = Storage.getList()
        if (projects) {
            
        }
    } */
}