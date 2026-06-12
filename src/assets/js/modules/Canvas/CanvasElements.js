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

        const name = entity.getName(T) ?? '';
        if (nameEl.innerHTML !== name)
            nameEl.innerHTML = name;

        const desc = entity.getDescription(T) ?? '';
        if (descEl.innerHTML !== desc)
            descEl.innerHTML = desc;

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
            <button class="element__delete">×</button>
            <div class="element__img"></div>
            <div class="name"></div>
            <div class="description"></div>
        </div>`;
        document.querySelector('.container').insertAdjacentHTML('beforeend', html);

        const el = document.querySelector(`.element[data-id="${elementInput.ID}"]`);
        el.querySelector('.element__delete').addEventListener('click', CanvasElements.onDelete);
        el.addEventListener('click', CanvasElements.onClick);
        p.canvas.cElements.elements[el.getAttribute('data-id')] = el;
    }

    static onClick(e) {
        p.elementInput.open(parseInt(e.currentTarget.dataset['id']));
        p.elementInput.load();
    }

    static onDelete(e) {
        e.stopPropagation();
        const ID = parseInt(e.currentTarget.closest('.element').dataset.id);
        CanvasElements.deleteEntity(ID);
    }

    static deleteEntity(ID) {
        const el = document.querySelector(`.element[data-id="${ID}"]`);
        if (el) el.remove();
        delete p.canvas.cElements.elements[String(ID)];
        p.elements[ID] = null;
        p.bonds = p.bonds.filter(b => b !== null && b.from !== ID && b.to !== ID);
        p.canvas.draw();
    }

    static updateBonds() {
        const svg = document.getElementById('bondsSvg');
        if (!svg) return;
        svg.innerHTML = '';

        const T = p.time;
        const container = document.querySelector('.container');
        if (!container || !p.bonds?.length) return;

        const NS = 'http://www.w3.org/2000/svg';

        p.bonds.forEach((bond, idx) => {
            if (!bond) return;

            const start = bond.start.get(T);
            const end   = bond.end.get(T);
            const visible =
                (start !== null && T.get() >= start) &&
                (end === null || end == 0 || T.get() <= end);
            if (!visible) return;

            const fromEl = container.querySelector(`.element[data-id="${bond.from}"]`);
            const toEl   = container.querySelector(`.element[data-id="${bond.to}"]`);
            if (!fromEl || !toEl) return;

            const x1 = fromEl.offsetLeft + fromEl.offsetWidth  / 2;
            const y1 = fromEl.offsetTop  + fromEl.offsetHeight / 2;
            const x2 = toEl.offsetLeft   + toEl.offsetWidth    / 2;
            const y2 = toEl.offsetTop    + toEl.offsetHeight   / 2;

            const hitLine = document.createElementNS(NS, 'line');
            hitLine.setAttribute('x1', x1); hitLine.setAttribute('y1', y1);
            hitLine.setAttribute('x2', x2); hitLine.setAttribute('y2', y2);
            hitLine.setAttribute('stroke', 'transparent');
            hitLine.setAttribute('stroke-width', '12');
            hitLine.style.cursor = 'pointer';
            hitLine.addEventListener('click', () => p.bondInput.open(idx));
            svg.appendChild(hitLine);

            const line = document.createElementNS(NS, 'line');
            line.setAttribute('x1', x1);
            line.setAttribute('y1', y1);
            line.setAttribute('x2', x2);
            line.setAttribute('y2', y2);
            line.setAttribute('stroke', 'var(--accent)');
            line.setAttribute('stroke-width', '1.5');
            line.setAttribute('stroke-opacity', '0.55');
            line.style.pointerEvents = 'none';
            svg.appendChild(line);

            const label = bond.label.get(T) || bond.type;
            if (label) {
                const text = document.createElementNS(NS, 'text');
                text.setAttribute('x', (x1 + x2) / 2);
                text.setAttribute('y', (y1 + y2) / 2 - 5);
                text.setAttribute('text-anchor', 'middle');
                text.setAttribute('fill', 'var(--text-secondary)');
                text.setAttribute('font-size', '11');
                text.setAttribute('font-family', 'system-ui, sans-serif');
                text.textContent = label;
                text.style.cursor = 'pointer';
                text.addEventListener('click', () => p.bondInput.open(idx));
                svg.appendChild(text);
            }
        });
    }
}
