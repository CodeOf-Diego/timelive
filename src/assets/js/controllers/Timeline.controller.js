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
    }

    static draw() {
        p.timeline.View.timeline.el.innerHTML = "";
        let T = p.time;
        for (let i = 0; i <= p.settings.length.get(); i++) {
            p.timeline.View.timeline.el.appendChild(
                new Option(i.toString(), i.toString(), false, T.get() === i)
            );
        }
    }

    static show() {
        p.timeline.View.timelineContainer.show();
    }

    static hide() {
        p.timeline.View.timelineContainer.hide();
    }
}
