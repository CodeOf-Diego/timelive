import SettingsModel from "../models/Settings.model";
import BaseController from "../modules/Controllers/BaseController";
import Focus from "../modules/Focus/Focus";
import SettingsView from "../views/Settings.view";
import { p } from "../Project";
import Timeline from "./Timeline.controller";
import Menu from "./Menu.controller";
import MenuModel from "../models/Menu.model";
import Storage from "../utils/Storage";
import Toolbox from "./Toolbox.controller";
import TypeX from "../TypeX";
import TimeX from "../TimeX";


/**
 * Global definition of a project, contains all required data to differenciate it from others and open/close/quicksave/upload a project
 * This class handles the logic while the respective controller binds it to the web elements
 * it has the following functionalities:
 * 
 * new() - set up a new project
 * load() - opens an existing project and loads it in the page
 * unload() - closes a project
 * WIP
 * 
 * 
 * @param {string} bgImage
 * @param {string} timeType
 * @param {TimeX} length
 * @param {Array} tags
 * @param {TypeX} description
 * @param {TypeX} name
 */
export default class Settings extends BaseController {

    constructor() {
        super()
        this.Model = new SettingsModel()
        this.View = new SettingsView()
        this.modelAttributes();
    }

    /** Binds the initial events and selectors when the page is fully loaded */
    static bind() {
        p.settings.View.linkSelectors()
        p.settings.View.settingsName.onChange(Settings.changedName)
        p.settings.View.settingsLength.onChange(Settings.changedLenght)
        p.settings.View.settingsDescription.onChange(Settings.changedDescription)
        p.settings.View.settingsSave.onClick(Settings.save)
        p.settings.View.settingsExit.onClick(Settings.exit)
    }

    static changedName() {
        if (p.settings.active) {
            p.settings.name = p.settings.View.settingsName.val()
        }
    }
    
    static changedDescription() {
        if (p.settings.active) {
            p.settings.description.set(p.settings.View.settingsDescription.val()) 
        }
    }
    

    /** when the project lenght web element is changed, updates the project data and pushes back if the world time is above the new max */
    static changedLenght() {
        if (p.settings.active) {
            p.settings.length.set(parseInt(p.settings.View.settingsLength.val()))
            if (p.time.get() > p.settings.length.get()) {
                p.time.set(p.settings.length.get());
            }
            Timeline.draw();
        }
    }

    /** Set up new project settings */
    new() {
        this.Model.new();
    }

    /** Loads project settings of an existing project */
    load(settings) {
        this.Model.load(settings.Model);
        this.View.load(this.Model)
        delete settings.Model
        delete settings.View
        Object.assign(this,settings)
    }

    /** Opens the settings tab */
    open() {
        /** Handles the drawing of the project settings */
        let T = p.time;
        this.View.settingsName.val(this.name);
        this.View.settingsLength.val(this.length.get());
        this.View.settingsDescription.val(this.description.get(T));
        this.View.settingsImg.val(this.bgImage.get(T));
        
        Settings.show()
        Focus.set('settings');
    }

    /** Closes the settings tab */
    static close() {
        Settings.hide()
        Focus.set('main');
    }

    static save() {

        // Assign a new UID if the project is new
        if (p.UID == 0) {
            let projects = Storage.getList()
            p.UID = Object.keys(projects).length + 1
        }

        let save = {
            settings: p.settings,
            project: {
                elements: p.elements,
                bonds:    p.bonds,
                events:   p.events,
            }
        }

        Storage.save(p.UID, save)
        /// MODEL SAVE
        /**
         * saving consists of converting the whole project data into a json an saving it in local storage
         * the structure is gonna be the following:
            {p.PUID:{settings: p.settings, project:{ the minimum amount of data needed to recreate the whole structure }},}

            PUID (project unique ID) is a local index inaccessible by the user to differentiate multiple projects 
         * 
         * 
        */

    }

    /** Exit the current project and goes back to menu */
    static exit() {
        /// MODEL SAVE

    
        Settings.hide()
        Toolbox.hide()
        Timeline.hide()
        Menu.show()
        Focus.set('menu');
   
    }







    
}