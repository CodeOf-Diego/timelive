import TypeX from "../../TypeX";

export default class Relation {

    constructor() {
        this.id = null;
        this.type = '';     // 'parent_of', 'allied_with', custom...
        this.from = null;   // entity ID
        this.to = null;     // entity ID
        this.label = new TypeX();   // visible label (can change over time)
        this.start = new TypeX();   // narrative time when relation becomes visible
        this.end = new TypeX();     // narrative time when relation ends (null = never)
    }

    static fromJSON(raw) {
        if (!raw) return null;
        const r = new Relation();
        r.id = raw.id;
        r.type = raw.type;
        r.from = raw.from;
        r.to = raw.to;
        Object.assign(r.label, raw.label);
        Object.assign(r.start, raw.start);
        Object.assign(r.end, raw.end);
        return r;
    }
}
