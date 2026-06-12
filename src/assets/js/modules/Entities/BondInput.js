import Relation from "./Relation";
import BondInputController from "../../controllers/BondInput.controller";
import { p } from "../../Project";
import Focus from "../Focus/Focus";

export default class BondInput {
    constructor() {
        this.controller = new BondInputController();
        this.id = null;
    }

    new() {
        this.id = null;
    }

    load() {
        this._populateSelects();
        this.controller.View.bondStart.val(p.time.get());
        this.controller.View.bondEnd.val('');
        this.controller.View.bondType.val('');
        this.controller.View.bondLabel.val('');
        this.controller.View.deleteBond.el.classList.add('hidden');
        this.controller.View.boxInputBond.show();
        this.controller.View.bondFrom.focus();
        Focus.set('bond');
    }

    open(idx) {
        this.id = idx;
        const bond = p.bonds[idx];
        const T = p.time;
        this._populateSelects();
        this.controller.View.bondFrom.el.value = bond.from;
        this.controller.View.bondTo.el.value = bond.to;
        this.controller.View.bondType.val(bond.type ?? '');
        this.controller.View.bondLabel.val(bond.label.get(T) ?? '');
        const startVal = bond.start.get(T);
        const endVal = bond.end.get(T);
        this.controller.View.bondStart.val(startVal ?? '');
        this.controller.View.bondEnd.val(endVal == 0 ? '' : (endVal ?? ''));
        this.controller.View.deleteBond.el.classList.remove('hidden');
        this.controller.View.boxInputBond.show();
        Focus.set('bond');
    }

    unload() {
        this.controller.View.boxInputBond.hide();
        Focus.set('main');
    }

    deleteBond() {
        if (this.id !== null) {
            p.canvas.deleteBond(this.id);
        }
        this.unload();
    }

    _populateSelects() {
        const T = p.time;
        const fromSel = this.controller.View.bondFrom.el;
        const toSel   = this.controller.View.bondTo.el;
        fromSel.innerHTML = '';
        toSel.innerHTML   = '';
        p.elements.forEach((entity, idx) => {
            if (entity === null) return;
            const name = entity.getName(T) || `Entity ${idx}`;
            fromSel.appendChild(new Option(name, idx));
            toSel.appendChild(new Option(name, idx));
        });
    }

    save() {
        const T = p.time;
        const isEdit = this.id !== null;
        const r = isEdit ? p.bonds[this.id] : new Relation();

        r.from = parseInt(this.controller.View.bondFrom.el.value);
        r.to   = parseInt(this.controller.View.bondTo.el.value);
        r.type = this.controller.View.bondType.val();

        const startVal = parseInt(this.controller.View.bondStart.val());
        const endVal   = parseInt(this.controller.View.bondEnd.val()) || 0;

        r.start.set(isNaN(startVal) ? T.get() : startVal, T);
        r.end.set(endVal, T);
        r.label.set(this.controller.View.bondLabel.val(), T);

        if (!isEdit) {
            r.id = p.bonds.length;
            p.bonds.push(r);
        }
    }
}
