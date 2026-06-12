import { p } from "../../Project";
import CanvasElements from "./CanvasElements";

/* Handles the drawing of the data inside the canvas */
export default class Canvas {
    constructor() {
        this.separation = 40;
    }
    
    /** When opening an existing or a new project binds all the CanvasElements to each respective element */
    loadProject() {
        document.querySelector('.container').querySelectorAll('.element').forEach(el => el.remove());
        this.cElements = new CanvasElements();
        p.elements.forEach((entity, idx) => {
            if (entity === null) return;
            CanvasElements.add({ ID: idx });
        });
        this.draw();
    }


    draw() {
        this.cElements.update();
        CanvasElements.updateBonds();
    }


    addElement(elementInput) {
        CanvasElements.add(elementInput)
        this.draw();
    }
}