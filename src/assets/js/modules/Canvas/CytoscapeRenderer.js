import cytoscape from 'cytoscape';
import { p } from '../../Project';

function cssVar(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function buildStyle() {
    return [
        {
            selector: 'node',
            style: {
                'width': 80,
                'height': 80,
                'shape': 'round-rectangle',
                'background-color': cssVar('--bg-elevated'),
                'border-width': 1.5,
                'border-color': cssVar('--border'),
                'background-fit': 'cover',
                'background-clip': 'node',
                'label': 'data(label)',
                'color': cssVar('--text'),
                'font-size': 11,
                'font-family': 'system-ui, sans-serif',
                'text-valign': 'bottom',
                'text-halign': 'center',
                'text-margin-y': 5,
            },
        },
        {
            selector: 'node:selected',
            style: { 'border-color': cssVar('--accent') },
        },
        {
            selector: 'edge',
            style: {
                'width': 1.5,
                'line-color': cssVar('--accent'),
                'opacity': 0.6,
                'curve-style': 'bezier',
                'label': 'data(label)',
                'font-size': 10,
                'color': cssVar('--text-secondary'),
                'font-family': 'system-ui, sans-serif',
                'text-rotation': 'autorotate',
                'text-background-color': cssVar('--bg'),
                'text-background-opacity': 0.8,
                'text-background-padding': '2px',
            },
        },
    ];
}

export default class CytoscapeRenderer {
    constructor() {
        this.cy = null;
    }

    init(container) {
        container.innerHTML = '';
        this.cy = cytoscape({
            container,
            elements: [],
            style: buildStyle(),
            layout: { name: 'preset' },
            userZoomingEnabled: true,
            userPanningEnabled: true,
            boxSelectionEnabled: false,
            selectionType: 'single',
        });

        this.cy.on('tap', 'node', e => {
            if (p.readOnly) return;
            const id = parseInt(e.target.id().slice(2));
            p.elementInput.open(id);
            p.elementInput.load();
        });

        this.cy.on('tap', 'edge', e => {
            if (p.readOnly) return;
            const idx = parseInt(e.target.id().slice(2));
            p.bondInput.open(idx);
        });
    }

    applyTheme() {
        if (!this.cy) return;
        this.cy.style(buildStyle()).update();
        this.draw();
    }

    loadProject() {
        if (!this.cy) return;
        this.cy.elements().remove();

        const count = p.elements.filter(e => e !== null).length;
        const cols = Math.max(1, Math.ceil(Math.sqrt(count)));
        let col = 0, row = 0;

        p.elements.forEach((entity, id) => {
            if (!entity) return;
            this.cy.add({
                group: 'nodes',
                data: { id: `e-${id}`, label: '', vis: null },
                position: { x: 100 + col * 150, y: 100 + row * 150 },
                style: { opacity: 0 },
            });
            col++;
            if (col >= cols) { col = 0; row++; }
        });

        p.bonds.forEach((bond, idx) => {
            if (!bond) return;
            this.cy.add({
                group: 'edges',
                data: { id: `b-${idx}`, source: `e-${bond.from}`, target: `e-${bond.to}`, label: '' },
            });
        });

        this.draw(false);
    }

    addNode(id) {
        const n = this.cy.nodes().length;
        this.cy.add({
            group: 'nodes',
            data: { id: `e-${id}`, label: '', vis: false },
            position: { x: 100 + n * 150, y: 100 },
            style: { opacity: 0, width: 50, height: 50, events: 'yes' },
        });
    }

    removeNode(id) {
        this.cy.getElementById(`e-${id}`).remove();
    }

    addEdge(idx) {
        const bond = p.bonds[idx];
        if (!bond) return;
        this.cy.add({
            group: 'edges',
            data: { id: `b-${idx}`, source: `e-${bond.from}`, target: `e-${bond.to}`, label: '' },
        });
    }

    removeEdge(idx) {
        this.cy.getElementById(`b-${idx}`).remove();
    }

    draw(animated = true) {
        if (!this.cy) return;
        const T = p.time;

        p.elements.forEach((entity, id) => {
            if (!entity) return;
            const node = this.cy.getElementById(`e-${id}`);
            if (!node.length) return;

            node.data('label', entity.getName(T) ?? '');
            node.style('background-image', entity.getImg(T) || 'none');

            const start   = entity.getStart(T);
            const end     = entity.getEnd(T);
            const visible = (start !== null && T.get() >= start)
                         && (end === null || end == 0 || T.get() <= end);

            const wasVisible = node.data('vis');
            if (visible === wasVisible) return;
            node.data('vis', visible);

            if (!animated) {
                node.style({ opacity: visible ? 1 : 0, events: visible ? 'yes' : 'no' });
                return;
            }

            node.stop(true, false);
            if (visible) {
                node.style({ opacity: 0, width: 50, height: 50, events: 'yes' });
                node.animate({ style: { opacity: 1, width: 80, height: 80 }, duration: 380, easing: 'spring(500, 20)' });
            } else {
                node.animate({
                    style: { opacity: 0, width: 50, height: 50 },
                    duration: 200,
                    easing: 'ease-in-cubic',
                    complete: () => { node.style({ events: 'no', width: 80, height: 80 }); },
                });
            }
        });

        p.bonds.forEach((bond, idx) => {
            if (!bond) return;
            const edge = this.cy.getElementById(`b-${idx}`);
            if (!edge.length) return;

            edge.data('label', bond.label.get(T) ?? bond.type ?? '');

            const start   = bond.start.get(T);
            const end     = bond.end.get(T);
            const visible = (start !== null && T.get() >= start)
                         && (end === null || end == 0 || T.get() <= end);

            edge.style('display', visible ? 'element' : 'none');
        });
    }
}
