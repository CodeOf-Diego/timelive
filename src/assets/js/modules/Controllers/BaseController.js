import ElementUtils from "../Utils/ElementUtils";
import { p } from "../../Project";

export default class BaseController extends ElementUtils {
  
  constructor() {
    super()
    this.active = 1;

    // Autoloads Model and View if their class exist
    //let view = this.constructor.name + "View"
    //if (typeof window[view] === "object") {
    //  this[view] = new window[view]()
    //}
  }
  
  enable() {
    this.active = 1;
  }
  disable() {
    this.active = 0;
  }
  
  modelAttributes() {
    for (let attribute in this.Model) {
      Object.defineProperty(this, attribute, {
        get: function()   {return this.Model[attribute]},
        set: function(val){this.Model[attribute] = val}
      });
    } 
  }

  /**
   * If a class has a view by default this method tries to show a configured element with the same name of the class
   */
  static show() {
    let name = this.name.toLowerCase()
    p[name]?.View[name]?.show()
  }

  /**
   * If a class has a view by default this method tries to show a configured element with the same name of the class
   */
  static hide() {
    let name = this.name.toLowerCase()
    p[name]?.View[name]?.hide()
  }
}
