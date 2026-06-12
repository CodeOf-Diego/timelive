import { p } from "../../Project";
import CytoscapeRenderer from "./CytoscapeRenderer";

export default class Canvas {
    constructor() {
        this.renderer = new CytoscapeRenderer();
    }

    loadProject() {
        if (!this.renderer.cy) {
            this.renderer.init(document.querySelector('.container'));
        }
        this.renderer.loadProject();
    }

    draw() {
        this.renderer.draw();
    }

    addElement(elementInput) {
        this.renderer.addNode(elementInput.ID);
        this.draw();
    }

    addBond(idx) {
        this.renderer.addEdge(idx);
        this.draw();
    }

    deleteEntity(id) {
        p.bonds.forEach((b, i) => {
            if (b && (b.from === id || b.to === id)) {
                this.renderer.removeEdge(i);
                p.bonds[i] = null;
            }
        });
        this.renderer.removeNode(id);
        p.elements[id] = null;
        this.draw();
    }

    deleteBond(idx) {
        this.renderer.removeEdge(idx);
        p.bonds[idx] = null;
        this.draw();
    }

    applyTheme() {
        this.renderer.applyTheme();
    }
}
