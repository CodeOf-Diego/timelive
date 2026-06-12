import BaseController from "../modules/Controllers/BaseController";
import TimelineView from "../views/Timeline.view";
import { p } from "../Project";

export default class Timeline extends BaseController {
    constructor() {
        super();
        this.View = new TimelineView();
    }

    static bind() {
        p.timeline.View.linkSelectors();

        p.timeline.View.timeline.onChange(() => {
            if (p.timeline.active) {
                p.time.set(parseInt(p.timeline.View.timeline.val()));
                Timeline.draw();
                p.canvas.draw();
            }
        });

        p.timeline.View.timelinePrev.onClick(() => {
            if (p.timeline.active) Timeline.prev();
        });

        p.timeline.View.timelineNext.onClick(() => {
            if (p.timeline.active) Timeline.next();
        });
    }

    static draw() {
        const slider = p.timeline.View.timeline.el;
        slider.max   = p.settings.length.get();
        slider.value = p.time.get();
        p.timeline.View.timelineLabel.el.textContent = p.time.get();
    }

    static prev() {
        if (p.time.get() > 0) {
            p.time.set(p.time.get() - 1);
            Timeline.draw();
            p.canvas.draw();
        }
    }

    static next() {
        if (p.time.get() < p.settings.length.get()) {
            p.time.set(p.time.get() + 1);
            Timeline.draw();
            p.canvas.draw();
        }
    }

    static show() {
        p.timeline.View.timelineContainer.show();
    }

    static hide() {
        p.timeline.View.timelineContainer.hide();
    }
}
