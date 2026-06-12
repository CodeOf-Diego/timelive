import SettingsModel from "../models/Settings.model";
import Utils from "../utils/Utils";
import BaseView from "./BaseView";
import { p } from "../Project";

/**
 * @param {Utils} settings 
 * @param {Utils} settingsLength 
 * @param {Utils} settingsName 
 * @param {Utils} settingsDescription 
 * @param {Utils} settingsImg 
 * @param {Utils} settingsSave 
 * @param {Utils} settingsExit 
 */
export default class SettingsView extends BaseView {

    /** Set up the class, listing the elements that will have interaction once binded */
        constructor() {
        super()
        this._selectors = {id:[
            "settings",
            "settingsName",
            "settingsLength",
            "settingsDescription",
            "settingsImg",
            "settingsSave",
            "settingsExit",
        ]}
    }

    
    /** Prints the loaded data of an existing project
     * @param {SettingsModel} Model 
     */
    load(Model) {
        this.settingsName.val(Model.name)
        this.settingsLength.val(Model.length.get(p.time))
        this.settingsDescription.val(Model.description.get(p.time))
        this.settingsImg.val(Model.bgImage.get(p.time))
    }
}
