import TypeX from "../../TypeX";

export default class Entity {

    constructor() {
        this.ID = null;
        this.type = 'person';
        this.name = new TypeX();
        this.description = new TypeX();
        this.img = new TypeX();
        this.start = new TypeX();
        this.end = new TypeX();
    }

    setType(type) { this.type = type; }
    getType() { return this.type; }

    setName(name, timeX) { this.name.set(name, timeX); }
    getName(timeX) { return this.name.get(timeX); }

    setDescription(description, timeX) { this.description.set(description, timeX); }
    getDescription(timeX) { return this.description.get(timeX); }

    setImg(img, timeX) { this.img.set(img, timeX); }
    getImg(timeX) { return this.img.get(timeX); }

    setStart(start, timeX) { this.start.set(start, timeX); }
    getStart(timeX) { return this.start.get(timeX); }

    setEnd(end, timeX) { this.end.set(end, timeX); }
    getEnd(timeX) { return this.end.get(timeX); }

    static fromJSON(raw) {
        if (!raw) return null;
        const e = new Entity();
        e.ID = raw.ID;
        e.type = raw.type ?? 'person';
        Object.assign(e.name, raw.name);
        Object.assign(e.description, raw.description);
        Object.assign(e.img, raw.img);
        Object.assign(e.start, raw.start);
        Object.assign(e.end, raw.end);
        return e;
    }
}
