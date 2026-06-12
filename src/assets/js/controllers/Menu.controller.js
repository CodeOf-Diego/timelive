import MenuModel from "../models/Menu.model";
import BaseController from "../modules/Controllers/BaseController";
import MenuView from "../views/Menu.view";
import { Project, p } from "../Project"
import Storage from "../utils/Storage";

/** Handles the interactions with the main menu */
export default class Menu extends BaseController {

    constructor() {
        super();
        this.Model = new MenuModel()
        this.View = new MenuView()
    }

    static bind() {
        p.menu.View.linkSelectors()
        p.menu.View.menuNew.onClick(Project.new);
    }


     /** Shows the menu of the app */
     static show() {
        // Reads and displays a list of the existing projects 
        let projects = Storage.getList(); 
        p.menu.View.printList(projects)
        p.menu.View.menu.show()
    }





}