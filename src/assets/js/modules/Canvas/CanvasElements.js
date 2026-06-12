import { p } from "../../Project";

export default class CanvasElements {

    constructor() {
        this.pElements = p.elements;
        this.elements = {};
        document.querySelectorAll('.element').forEach(el => {
            this.elements[el.getAttribute('data-id')] = el;
        });
    }

    update() {
        for (let ID in this.elements) {
            this.#updateElement(parseInt(ID))
        }
    }

    #updateElement(ID) {
        const T = p.time;
        const el = this.elements[ID];
        const entity = p.elements[ID];

        const nameEl = el.querySelector('.name');
        const descEl = el.querySelector('.description');
        const imgEl  = el.querySelector('.element__img');

        if (nameEl.innerHTML !== entity.getName(T))
            nameEl.innerHTML = entity.getName(T);

        if (descEl.innerHTML !== entity.getDescription(T))
            descEl.innerHTML = entity.getDescription(T);

        const imgUrl = "url('" + entity.getImg(T) + "')";
        if (imgEl.style.backgroundImage !== imgUrl)
            imgEl.style.backgroundImage = imgUrl;

        const start = entity.getStart(T);
        const end   = entity.getEnd(T);
        const visible =
            (start !== null && T.get() >= start) &&
            (end === null || end == 0 || T.get() <= end);
        el.style.opacity = visible ? '1' : '0';
        el.style.pointerEvents = visible ? '' : 'none';
    }

    static newPosition() {
        let max = 0;
        let found = false;
        document.querySelectorAll('.element').forEach(el => {
            max = Math.max(max, el.offsetLeft + el.offsetWidth);
            found = true;
        });
        return max + (found ? 20 : 40);
    }

    static add(elementInput) {
        const left = CanvasElements.newPosition();
        const html = `
        <div class="element" style="left:${left}px; top:40px" data-id="${elementInput.ID}">
            <div class="element__img"></div>
            <div class="name"></div>
            <div class="description"></div>
        </div>`;
        document.querySelector('.container').insertAdjacentHTML('beforeend', html);

        const el = document.querySelector(`.element[data-id="${elementInput.ID}"]`);
        el.addEventListener('click', CanvasElements.onClick);
        p.canvas.cElements.elements[el.getAttribute('data-id')] = el;
    }

    static onClick(e) {
        p.elementInput.open(parseInt(e.currentTarget.dataset['id']));
        p.elementInput.load();
    }
}
