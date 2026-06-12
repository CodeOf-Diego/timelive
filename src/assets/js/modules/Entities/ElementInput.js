import Entity from "./Entity";
import ElementInputController from "../../controllers/ElementInput.controller";
import { p } from "../../Project";
import Focus from "../Focus/Focus";

/*
 The class handles the creation of an element and it's interaction with the input box
 */
 export default class ElementInput extends Entity {

    constructor() {
        super();
        this.controller = new ElementInputController();
        this.isNewElement = false;
    }

    new() {
        let T = p.time;
        this.setName('',T);
        this.setDescription('',T);
        this.setStart(p.time.get(),T);
        this.setEnd(0,T);
        this.setImg('',T);
        this.ID = 0;
    }

    /* Open an element input interface, if it's an existing element the corresponding data is passed*/
    open(idOpen) {
        if (p.elements[parseInt(idOpen)] !== undefined) {
            this.ID = idOpen;
            this.name = p.elements[idOpen].name.duplicate();
            this.description = p.elements[idOpen].description.duplicate();
            this.start = p.elements[idOpen].start.duplicate();
            this.end = p.elements[idOpen].end.duplicate();
            this.img = p.elements[idOpen].img.duplicate();
        }
        else {
            this.new();
        }
    }

    /* Load the element input box, showing the variables */
    load() {
        this.controller.View.boxInputElement.show();
        this.writeVariables();
        const isEdit = this.ID !== 0;
        const btn = this.controller.View.deleteElement.el;
        btn.classList.toggle('hidden', !isEdit);
        Focus.set('element');
    }

    unload() {
        this.controller.View.boxInputElement.hide()
        Focus.set('main');
        if (this.isNewElement) {
            p.canvas.addElement(this);
            this.isNewElement = false;
        }
    }

    delete() {
        if (this.ID !== 0) {
            p.canvas.deleteEntity(this.ID);
        }
        this.controller.View.boxInputElement.hide();
        Focus.set('main');
    }

    /** Writes the variables from the data into the web page */
    writeVariables() {
        let T = p.time;
        this.controller.View.elementName.val(this.getName(T));
        this.controller.View.elementDescription.val(this.getDescription(T));
        this.controller.View.elementStart.val(this.getStart(T));
        this.controller.View.elementEnd.val(this.getEnd(T));
        this.controller.View.elementImg.val(this.getImg(T));
        this.controller.View.elementName.focus()
    }

    /** Reads the variables from the web page and writes it as data */
    readVariables() {
        let T = p.time;
        this.setName(this.controller.View.elementName.val(),T);
        this.setDescription(this.controller.View.elementDescription.val(),T);
        this.setStart(this.controller.View.elementStart.val(),T);
        this.setEnd(this.controller.View.elementEnd.val(),T);
        this.setImg(this.controller.View.elementImg.val(),T);
    }

    /* New elements are appended at the end of the public array,
       In existing elements are updated only the attributes with changed values */
    save() {
        let T = p.time;
        this.isNewElement = this.ID === 0;
        if(this.ID === 0) {
            let newElement = new Entity();
            newElement.setName(this.getName(T),T);
            newElement.setDescription(this.getDescription(T),T);
            newElement.setStart(this.getStart(T),T);
            newElement.setEnd(this.getEnd(T),T);
            newElement.setImg(this.getImg(T),T);
            this.ID = p.elements.push(newElement) - 1;
        }
        else {
            let currElement = p.elements[this.ID];
            if (currElement.getName(T) !== this.getName(T))
                currElement.setName(this.getName(T), T)
            if (currElement.getDescription(T) !== this.getDescription(T))
                currElement.setDescription(this.getDescription(T), T)
            if (currElement.getStart(T) !== this.getStart(T))
                currElement.setStart(this.getStart(T), T)
            if (currElement.getEnd(T) !== this.getEnd(T))
                currElement.setEnd(this.getEnd(T), T)
            if (currElement.getImg(T) !== this.getImg(T))
                currElement.setImg(this.getImg(T), T)
        }
    }
}