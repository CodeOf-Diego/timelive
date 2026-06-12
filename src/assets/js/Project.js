import TimeX from "./TimeX";
import Keyboard from "./modules/Keyboard/Keyboard";
import Focus from "./modules/Focus/Focus";
import Canvas from "./modules/Canvas/Canvas";
import ElementInput from "./modules/Entities/ElementInput";
import BondInput from "./modules/Entities/BondInput";
import Entity from "./modules/Entities/Entity";
import StoryEvent from "./modules/Entities/StoryEvent";
import Relation from "./modules/Entities/Relation";
import ImageLoader from "./modules/ImageLoader/ImageLoader";
import Menu from "./controllers/Menu.controller";
import Settings from "./controllers/Settings.controller";
import Toolbox from "./controllers/Toolbox.controller";
import Timeline from "./controllers/Timeline.controller";
import ElementInputController from "./controllers/ElementInput.controller";
import BondInputController from "./controllers/BondInput.controller";
import Storage from "./utils/Storage";

class Project {
    UID;
    constructor() {
        this.time = new TimeX();
        this.readOnly = false;
        this.projectView;
        
        this.menu = new Menu();
        this.toolbox = new Toolbox();
        this.timeline = new Timeline();
        this.settings = new Settings();
        this.keyboard = new Keyboard();
        this.focus = new Focus();
        this.imageLoader = new ImageLoader();
        this.canvas = new Canvas();
        
        /** @type {Entity[]} */
        this.elements;
        this.elementInput = new ElementInput();

        /** @type {Relation[]} */
        this.bonds;
        /** @type {StoryEvent[]} */
        this.events;
        this.bondInput = new BondInput();
    }
    
    /** Initiate a new project */
    static new() {
        p.UID = 0   // by default a new project is set to 0 so that during the first save a new value is created
        p.time.set(1);
        p.settings.new();
        p.projectView = p.createNewProjectView();

        p.imageLoader.new()
        p.elements = [null];
        p.bonds = [];
        p.events = [];
        p.canvas.loadProject()  // for now it is assumed this works on a single constant project
        p.bondInput.new();

        Focus.set('main')
        Menu.hide()
        Toolbox.show()
        Timeline.draw()
        Timeline.show()
    }

    static open(UID) {
        let projectData = Storage.getProject(UID)

        p.UID = UID
        p.time.set(1);
        p.settings.load(projectData.settings)

        p.projectView = p.createNewProjectView();

        p.imageLoader.new()
        p.elements = (projectData.project.elements ?? [null])
            .map(el => el === null ? null : Entity.fromJSON(el));
        p.bonds = (projectData.project.bonds ?? [])
            .map(b => Relation.fromJSON(b));
        p.events = (projectData.project.events ?? [])
            .map(ev => StoryEvent.fromJSON(ev));
        p.canvas.loadProject()  // for now it is assumed this works on a single constant project
        p.bondInput.new();

        Focus.set('main')
        Menu.hide()
        Toolbox.show()
        Timeline.draw()
        Timeline.show()
    }

    createNewProjectSettings() {
        return {
            timeFormat : 'episode'
        }
    }

    createNewProjectView() {
        return {
            showDeath : 1,
            showKilledBy : 1,
            showNames : 1
        }
    }

    /* Sets up all the controllers and the elements of the project */
    setUp() {
        Menu.bind()
        Settings.bind()
        Toolbox.bind()
        Timeline.bind()
        ElementInputController.bind()
        BondInputController.bind()
    }

    static openReadOnly(data) {
        p.readOnly = true;
        p.UID = 0;
        p.time.set(1);
        p.settings.load(data.settings);

        p.imageLoader.new();
        p.elements = (data.project.elements ?? [null])
            .map(el => el === null ? null : Entity.fromJSON(el));
        p.bonds = (data.project.bonds ?? [])
            .map(b => Relation.fromJSON(b));
        p.events = (data.project.events ?? [])
            .map(ev => StoryEvent.fromJSON(ev));
        p.canvas.loadProject();
        p.bondInput.new();

        Focus.set('main');
        Menu.hide();
        Toolbox.showReadOnly();
        Timeline.draw();
        Timeline.show();
    }

    /** Starts the engine */
    start() {
        const hashData = Storage.decodeHash();
        if (hashData) {
            Project.openReadOnly(hashData);
        } else {
            Menu.show();
            Focus.set('menu');
        }
    }

}

const p = new Project();

export {Project, p}