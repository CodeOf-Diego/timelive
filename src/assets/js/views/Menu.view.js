import Utils from "../utils/Utils";
import BaseView from "./BaseView";
import { Project, p } from "../Project"

/**
 * @param {Utils} menu 
 * @param {Utils} menuNew 
 * @param {Utils} menuList 
 */
export default class MenuView extends BaseView {

    /** Set up the class, listing the elements that will have interaction once binded */
    constructor() {
        super()
        this._selectors = {id:[
            "menu",
            "menuNew",
            "menuList",
        ]}
    }


    printList(list) {
        let button, buttonID;
        p.menu.View.menuList.el.innerHTML = ''
        if (list) {
            for (let UID in list) {
                UID = parseInt(UID)
                if (UID) {
                    buttonID = 'load'+UID
                    button = document.createElement('button');
                    button.setAttribute('id', buttonID);
                    button.setAttribute('type', 'button');
                    button.setAttribute('value', UID);
                    button.className = 'project-list__item';
                    button.textContent = list[UID].settings.Model.name;
        
                    p.menu.View.menuList.el.appendChild(button)
                    p.menu.View[buttonID] = new Utils(buttonID)
                    p.menu.View[buttonID].onClick(()=>{Project.open(UID)})
                }
            }   
        }
    }
}
