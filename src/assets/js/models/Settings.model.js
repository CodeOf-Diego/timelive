import TimeX from "../TimeX";
import TypeX from "../TypeX";
import { p } from "../Project";

/**
 * @param {string} bgImage
 * @param {string} timeType
 * @param {TimeX} length
 * @param {Array} tags
 * @param {TypeX} description
 * @param {TypeX} name
 */
export default class SettingsModel {
    
    constructor() {
        this.name = '';
        this.timeType = '';
        this.length = new TimeX();
        this.tags = [];
        this.description = new TypeX();
        this.bgImage = new TypeX();
    }

    new() {
        let T = p.time;
        this.name = "New Project";
        this.timeType = 'episode';
        this.length.set(10);
        this.tags = [];
        this.description.set("", T);
        this.bgImage.set("", T);
    }

    load(settings) {   
        this.name = settings.name
        this.timeType = settings.timeType
        Object.assign(this.length, settings.length)
        Object.assign(this.tags, settings.tags)
        Object.assign(this.description, settings.description)
        Object.assign(this.bgImage, settings.bgImage)
    }

}

