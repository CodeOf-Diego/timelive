export default class StoryEvent {

    constructor() {
        this.id = null;
        this.narrativeTime = 0;
        this.chronologicalTime = null;
        this.type = '';
        this.description = '';
        this.participants = []; // [{entityId, role}]
    }

    addParticipant(entityId, role) {
        this.participants.push({ entityId, role });
    }

    removeParticipant(entityId) {
        this.participants = this.participants.filter(p => p.entityId !== entityId);
    }

    getParticipantsByRole(role) {
        return this.participants.filter(p => p.role === role);
    }

    /** All events where a given entity participates (any role) */
    static forEntity(events, entityId) {
        return events.filter(ev => ev.participants.some(p => p.entityId === entityId));
    }

    static fromJSON(raw) {
        const ev = new StoryEvent();
        Object.assign(ev, raw);
        return ev;
    }
}
