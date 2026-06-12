import BaseView from "./BaseView";

export default class TimelineView extends BaseView {
    constructor() {
        super();
        this._selectors = {id: [
            "timeline",
            "timelineContainer",
            "timelinePrev",
            "timelineNext",
            "timelineLabel",
        ]}
    }
}
