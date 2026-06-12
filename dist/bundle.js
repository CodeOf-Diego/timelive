var __defProp = Object.defineProperty;
var __typeError = (msg) => {
  throw TypeError(msg);
};
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);
var _ImageLoader_static, getImage_fn, _CanvasElements_instances, updateElement_fn;
(function polyfill() {
  const relList = document.createElement("link").relList;
  if (relList && relList.supports && relList.supports("modulepreload")) {
    return;
  }
  for (const link of document.querySelectorAll('link[rel="modulepreload"]')) {
    processPreload(link);
  }
  new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type !== "childList") {
        continue;
      }
      for (const node of mutation.addedNodes) {
        if (node.tagName === "LINK" && node.rel === "modulepreload")
          processPreload(node);
      }
    }
  }).observe(document, { childList: true, subtree: true });
  function getFetchOpts(link) {
    const fetchOpts = {};
    if (link.integrity) fetchOpts.integrity = link.integrity;
    if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
    if (link.crossOrigin === "use-credentials")
      fetchOpts.credentials = "include";
    else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
    else fetchOpts.credentials = "same-origin";
    return fetchOpts;
  }
  function processPreload(link) {
    if (link.ep)
      return;
    link.ep = true;
    const fetchOpts = getFetchOpts(link);
    fetch(link.href, fetchOpts);
  }
})();
class TimeX {
  constructor() {
    this.data = 0;
  }
  set(data) {
    this.data = parseInt(data);
  }
  get() {
    return this.getTimeValue();
  }
  getTimeValue() {
    return this.data;
  }
}
class TypeX {
  /* The default value of the data is a region going from 0 to infinity with null value */
  constructor() {
    this.data = [null];
    this.regions = 1;
  }
  /* Check if region start in given time */
  isRegionStart(timeX) {
    return Object.keys(this.data).indexOf(String(timeX.get())) >= 0;
  }
  /* Find the beginning of a region from a given time */
  findRegionStartTimeX(timeX) {
    let keyframes = Object.keys(this.data);
    return this.findRegionStartRecursive(keyframes, 0, keyframes.length - 1, timeX);
  }
  /* Binary search the start time of a region given a time. The start time is included in the region */
  findRegionStartRecursive(keyframes, min, max, timeX) {
    let avg = parseInt((max + min) / 2);
    if (max - min > 1) {
      if (keyframes[avg] < timeX.get())
        return this.findRegionStartRecursive(keyframes, avg, max, timeX);
      else if (keyframes[avg] > timeX.get())
        return this.findRegionStartRecursive(keyframes, min, avg, timeX);
      else
        return keyframes[avg];
    } else {
      if (keyframes[max] <= timeX.get())
        return keyframes[max];
      return keyframes[min];
    }
  }
  /* Adds a new value at a specific time, changes the number of total regions */
  set(data, timeX) {
    if (!this.isRegionStart(timeX))
      this.regions += 1;
    this.data[timeX.get()] = data;
  }
  /* Removes a region. If removed the 1st of multiple region the next one will expand to time 0 */
  unset(timeX) {
    if (this.regions == 1) {
      this.data = [null];
    } else {
      let time = this.findRegionStartTimeX(timeX);
      this.regions -= 1;
      if (time > 0) {
        delete this.data[time];
      } else {
        let keyframes = Object.keys(this.data);
        this.data[keyframes[0]] = this.data[keyframes[1]];
        delete this.data[keyframes[1]];
      }
    }
  }
  /* Return the data value at a specific time */
  get(timeX) {
    return this.data[this.findRegionStartTimeX(timeX)];
  }
  /* Move an existing region start in the timeline. The region starting at 0 cannot be moved */
  move(timeFrom, timeTo) {
    if (this.isRegionStart(timeFrom) && timeFrom.get() != 0 && timeFrom.get() != timeTo.get()) {
      if (this.isRegionStart(timeTo))
        this.regions--;
      this.data[timeTo.get()] = this.data[timeFrom.get()];
      delete this.data[timeFrom.get()];
    }
  }
  /* Duplicates the data and returns a copy */
  duplicate() {
    const copy = new TypeX();
    copy.regions = this.regions;
    Object.keys(this.data).forEach((k) => {
      copy.data[k] = this.data[k];
    });
    return copy;
  }
}
class SettingsModel {
  constructor() {
    this.name = "";
    this.timeType = "";
    this.length = new TimeX();
    this.tags = [];
    this.description = new TypeX();
    this.bgImage = new TypeX();
  }
  new() {
    let T = p.time;
    this.name = "New Project";
    this.timeType = "episode";
    this.length.set(10);
    this.tags = [];
    this.description.set("", T);
    this.bgImage.set("", T);
  }
  load(settings) {
    this.name = settings.name;
    this.timeType = settings.timeType;
    Object.assign(this.length, settings.length);
    Object.assign(this.tags, settings.tags);
    Object.assign(this.description, settings.description);
    Object.assign(this.bgImage, settings.bgImage);
  }
}
class ElementUtils {
  constructor(id = "") {
    if (id !== "") {
      this.el = ElementUtils.byID(id);
    }
  }
  show() {
    this.el.classList.remove("hidden");
  }
  hide() {
    this.el.classList.add("hidden");
  }
  ready(callback) {
    window.addEventListener("load", callback);
  }
  /** Adds an onClick event to the main element of the class, if specified */
  onClick(callback) {
    this.el.addEventListener("click", callback);
  }
  onChange(callback) {
    this.el.addEventListener("change", callback);
  }
  focus() {
    this.el.focus();
  }
  val(value = null) {
    if (value === null)
      return this.el.value;
    this.el.value = value;
  }
  static byID(el) {
    return document.getElementById(el);
  }
}
class BaseController extends ElementUtils {
  constructor() {
    super();
    this.active = 1;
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
        get: function() {
          return this.Model[attribute];
        },
        set: function(val) {
          this.Model[attribute] = val;
        }
      });
    }
  }
  /**
   * If a class has a view by default this method tries to show a configured element with the same name of the class
   */
  static show() {
    var _a, _b;
    let name = this.name.toLowerCase();
    (_b = (_a = p[name]) == null ? void 0 : _a.View[name]) == null ? void 0 : _b.show();
  }
  /**
   * If a class has a view by default this method tries to show a configured element with the same name of the class
   */
  static hide() {
    var _a, _b;
    let name = this.name.toLowerCase();
    (_b = (_a = p[name]) == null ? void 0 : _a.View[name]) == null ? void 0 : _b.hide();
  }
}
class Focus {
  constructor() {
    this.focus = "menu";
  }
  static set(newFocus) {
    if (Focus.isValid(newFocus) && this.focus !== newFocus) {
      p.focus = newFocus;
      Focus.updateControllers();
    }
  }
  static get() {
    return p.focus;
  }
  static isValid(newFocus) {
    return [
      "main",
      "element",
      "bond",
      "settings",
      "menu"
    ].includes(newFocus);
  }
  static updateControllers() {
    switch (Focus.get()) {
      case "main":
        p.toolbox.enable();
        p.settings.disable();
        break;
      case "element":
      case "bond":
        p.toolbox.enable();
        p.settings.disable();
        break;
      case "settings":
        p.toolbox.disable();
        p.settings.enable();
        break;
      case "menu":
        p.toolbox.disable();
        p.settings.disable();
        p.menu.enable();
        break;
    }
  }
}
class Utils {
  constructor(id = "") {
    if (id !== "") {
      this.el = Utils.byID(id);
    }
  }
  show() {
    this.el.classList.remove("hidden");
  }
  hide() {
    this.el.classList.add("hidden");
  }
  ready(callback) {
    this.el.addEventListener("load", callback);
  }
  /** Adds an onClick event to the main element of the class, if specified */
  onClick(callback) {
    this.el.addEventListener("click", callback);
  }
  onChange(callback) {
    this.el.addEventListener("change", callback);
  }
  focus() {
    this.el.focus();
  }
  val(value = null) {
    if (value === null)
      return this.el.value;
    this.el.value = value;
  }
  static byID(elementId) {
    return document.getElementById(elementId);
  }
}
class BaseView {
  /**
   * if an object structure of the elements is defined in the view
   * binds them to allow interaction with them
   * @param {id:[string]} this._selectors 
   */
  linkSelectors() {
    if (this._selectors !== void 0) {
      for (let i in this._selectors.id)
        this[this._selectors.id[i]] = new Utils(this._selectors.id[i]);
    }
  }
}
class SettingsView extends BaseView {
  /** Set up the class, listing the elements that will have interaction once binded */
  constructor() {
    super();
    this._selectors = { id: [
      "settings",
      "settingsName",
      "settingsLength",
      "settingsDescription",
      "settingsImg",
      "settingsSave",
      "settingsExit"
    ] };
  }
  /** Prints the loaded data of an existing project
   * @param {SettingsModel} Model 
   */
  load(Model) {
    this.settingsName.val(Model.name);
    this.settingsLength.val(Model.length.get(p.time));
    this.settingsDescription.val(Model.description.get(p.time));
    this.settingsImg.val(Model.bgImage.get(p.time));
  }
}
class TimelineView extends BaseView {
  constructor() {
    super();
    this._selectors = { id: [
      "timeline",
      "timelineContainer",
      "timelinePrev",
      "timelineNext",
      "timelineLabel"
    ] };
  }
}
class Timeline extends BaseController {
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
    slider.max = p.settings.length.get();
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
class MenuModel {
  constructor() {
  }
}
class MenuView extends BaseView {
  /** Set up the class, listing the elements that will have interaction once binded */
  constructor() {
    super();
    this._selectors = { id: [
      "menu",
      "menuNew",
      "menuList"
    ] };
  }
  printList(list) {
    let button, buttonID;
    p.menu.View.menuList.el.innerHTML = "";
    if (list) {
      for (let UID in list) {
        UID = parseInt(UID);
        if (UID) {
          buttonID = "load" + UID;
          button = document.createElement("button");
          button.setAttribute("id", buttonID);
          button.setAttribute("type", "button");
          button.setAttribute("value", UID);
          button.textContent = list[UID].settings.Model.name;
          p.menu.View.menuList.el.appendChild(button);
          p.menu.View[buttonID] = new Utils(buttonID);
          p.menu.View[buttonID].onClick(() => {
            Project.open(UID);
          });
        }
      }
    }
  }
}
class Storage {
  static getList() {
    let json = localStorage.getItem("projects") ?? "{}";
    return JSON.parse(json);
  }
  static save(UID, data) {
    let projects = Storage.getList();
    projects[parseInt(UID)] = data;
    projects = JSON.stringify(projects);
    localStorage.setItem("projects", projects);
  }
  static getProject(UID) {
    let list = Storage.getList();
    return list[UID] ?? false;
  }
}
class Menu extends BaseController {
  constructor() {
    super();
    this.Model = new MenuModel();
    this.View = new MenuView();
  }
  static bind() {
    p.menu.View.linkSelectors();
    p.menu.View.menuNew.onClick(Project.new);
  }
  /** Shows the menu of the app */
  static show() {
    let projects = Storage.getList();
    p.menu.View.printList(projects);
    p.menu.View.menu.show();
  }
}
class ToolboxView extends BaseView {
  /** Set up the class, listing the elements that will have interaction once binded */
  constructor() {
    super();
    this._selectors = { id: [
      "toolbox",
      "newElement",
      "newBond",
      "themeToggle"
    ] };
  }
}
class Toolbox extends BaseController {
  constructor() {
    super();
    this.View = new ToolboxView();
  }
  static bind() {
    p.toolbox.View.linkSelectors();
    p.toolbox.View.newElement.onClick(Toolbox.addNewElement);
    p.toolbox.View.newBond.onClick(Toolbox.addNewBond);
    p.toolbox.View.themeToggle.onClick(Toolbox.toggleTheme);
    const saved = localStorage.getItem("theme") ?? "dark";
    document.documentElement.dataset.theme = saved;
  }
  static addNewElement() {
    if (p.toolbox.active) {
      p.elementInput.new();
      p.elementInput.load();
    }
  }
  static addNewBond() {
    if (p.toolbox.active) {
      p.bondInput.new();
      p.bondInput.load();
    }
  }
  static toggleTheme() {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
  }
}
class Settings extends BaseController {
  constructor() {
    super();
    this.Model = new SettingsModel();
    this.View = new SettingsView();
    this.modelAttributes();
  }
  /** Binds the initial events and selectors when the page is fully loaded */
  static bind() {
    p.settings.View.linkSelectors();
    p.settings.View.settingsName.onChange(Settings.changedName);
    p.settings.View.settingsLength.onChange(Settings.changedLenght);
    p.settings.View.settingsDescription.onChange(Settings.changedDescription);
    p.settings.View.settingsSave.onClick(Settings.save);
    p.settings.View.settingsExit.onClick(Settings.exit);
  }
  static changedName() {
    if (p.settings.active) {
      p.settings.name = p.settings.View.settingsName.val();
    }
  }
  static changedDescription() {
    if (p.settings.active) {
      p.settings.description.set(p.settings.View.settingsDescription.val());
    }
  }
  /** when the project lenght web element is changed, updates the project data and pushes back if the world time is above the new max */
  static changedLenght() {
    if (p.settings.active) {
      p.settings.length.set(parseInt(p.settings.View.settingsLength.val()));
      if (p.time.get() > p.settings.length.get()) {
        p.time.set(p.settings.length.get());
      }
      Timeline.draw();
    }
  }
  /** Set up new project settings */
  new() {
    this.Model.new();
  }
  /** Loads project settings of an existing project */
  load(settings) {
    this.Model.load(settings.Model);
    this.View.load(this.Model);
    delete settings.Model;
    delete settings.View;
    Object.assign(this, settings);
  }
  /** Opens the settings tab */
  open() {
    let T = p.time;
    this.View.settingsName.val(this.name);
    this.View.settingsLength.val(this.length.get());
    this.View.settingsDescription.val(this.description.get(T));
    this.View.settingsImg.val(this.bgImage.get(T));
    Settings.show();
    Focus.set("settings");
  }
  /** Closes the settings tab */
  static close() {
    Settings.hide();
    Focus.set("main");
  }
  static save() {
    if (p.UID == 0) {
      let projects = Storage.getList();
      p.UID = Object.keys(projects).length + 1;
    }
    let save = {
      settings: p.settings,
      project: p
    };
    Storage.save(p.UID, save);
    localStorage.setItem(p.UID, save);
  }
  /** Exit the current project and goes back to menu */
  static exit() {
    Settings.hide();
    Toolbox.hide();
    Timeline.hide();
    Menu.show();
    Focus.set("menu");
  }
}
class ElementInputView extends BaseView {
  constructor() {
    super();
    this._selectors = { id: [
      "boxInputElement",
      "elementName",
      "elementDescription",
      "elementStart",
      "elementEnd",
      "elementImg",
      "saveElement"
    ] };
  }
}
const _ImageLoader = class _ImageLoader {
  // random images
  // https://toppng.com/uploads/preview/question-marks-png-11552247920xwjr8vuvf8.png
  // https://photographylife.com/wp-content/uploads/2020/03/Ultra-Wide-Angle-Panoramas-1.jpg
  // https://static.kodami.it/wp-content/uploads/sites/31/2021/03/iStock-140469307.jpg
  constructor() {
  }
  new() {
    this.urls = [];
  }
  /** when opening an existing project looks for all the url in the various places and loads them in the url array, while loading each single image */
  loadBatch() {
  }
  /** Adds a new url to the list of images to be loaded and loads it */
  static addURL(URL) {
    var _a;
    if (URL != "" && !p.imageLoader.urls.includes(URL)) {
      p.imageLoader.urls.push(URL);
      __privateMethod(_a = _ImageLoader, _ImageLoader_static, getImage_fn).call(_a, URL);
    }
  }
};
_ImageLoader_static = new WeakSet();
getImage_fn = function(URL) {
  let img = new Image();
  img.src = URL;
};
__privateAdd(_ImageLoader, _ImageLoader_static);
let ImageLoader = _ImageLoader;
class ElementInputController extends BaseController {
  constructor() {
    super();
    this.View = new ElementInputView();
  }
  static bind() {
    p.elementInput.controller.View.linkSelectors();
    p.elementInput.controller.View.saveElement.onClick(ElementInputController.onSave);
  }
  static onSave() {
    if (p.elementInput.controller.active) {
      p.elementInput.readVariables();
      p.elementInput.save();
      ImageLoader.addURL(p.elementInput.getImg(p.time));
      p.elementInput.unload();
      p.canvas.draw();
    }
  }
}
class BondInputView extends BaseView {
  constructor() {
    super();
    this._selectors = { id: [
      "boxInputBond",
      "bondFrom",
      "bondTo",
      "bondType",
      "bondLabel",
      "bondStart",
      "bondEnd",
      "saveBond",
      "deleteBond"
    ] };
  }
}
class BondInputController extends BaseController {
  constructor() {
    super();
    this.View = new BondInputView();
  }
  static bind() {
    p.bondInput.controller.View.linkSelectors();
    p.bondInput.controller.View.saveBond.onClick(BondInputController.onSave);
    p.bondInput.controller.View.deleteBond.onClick(BondInputController.onDelete);
  }
  static onSave() {
    if (p.bondInput.controller.active) {
      p.bondInput.save();
      p.bondInput.unload();
      p.canvas.draw();
    }
  }
  static onDelete() {
    if (p.bondInput.controller.active) {
      p.bondInput.deleteBond();
    }
  }
}
class Keyboard {
  constructor() {
    this.keyList = [];
    this.countdown = 200;
    this.last_timeout = 0;
    this.debug = false;
    addEventListener("keydown", this.registerKey);
  }
  registerKey(e) {
    if (p.keyboard.last_timeout !== 0) {
      clearTimeout(p.keyboard.last_timeout);
    }
    switch (Focus.get()) {
      case "main":
        p.keyboard.mainControls(e);
        break;
      case "settings":
        p.keyboard.settingsControls(e);
        break;
      case "element":
        p.keyboard.elementControls(e);
        break;
      case "bond":
        p.keyboard.bondControls(e);
        break;
    }
    p.keyboard.last_timeout = setTimeout(p.keyboard.getWord, p.keyboard.countdown);
    p.keyboard.keyList.push(e.key);
  }
  getWord() {
    if (p.keyboard.keyList.length > 0) {
      let keyword = p.keyboard.keyList.join("");
      p.keyboard.keyList = [];
      if (p.keyboard.debug)
        p.keyboard.search(keyword);
    }
  }
  search(keyword) {
    console.log(keyword);
  }
  mainControls(e) {
    switch (e.key) {
      case "n":
        p.elementInput.new();
        p.elementInput.load();
        e.preventDefault();
        break;
      case "r":
        p.bondInput.new();
        p.bondInput.load();
        e.preventDefault();
        break;
      case "Escape":
        p.settings.open();
        break;
      case "ArrowLeft":
        Timeline.prev();
        break;
      case "ArrowRight":
        Timeline.next();
        break;
    }
  }
  settingsControls(e) {
    switch (e.key) {
      case "Escape":
        Settings.close();
        break;
    }
  }
  elementControls(e) {
    switch (e.key) {
      case "Escape":
        p.elementInput.unload();
        break;
      case "Enter":
        e.preventDefault();
        ElementInputController.onSave();
        break;
    }
  }
  bondControls(e) {
    switch (e.key) {
      case "Escape":
        p.bondInput.unload();
        break;
      case "Enter":
        e.preventDefault();
        BondInputController.onSave();
        break;
    }
  }
}
const _CanvasElements = class _CanvasElements {
  constructor() {
    __privateAdd(this, _CanvasElements_instances);
    this.pElements = p.elements;
    this.elements = {};
    document.querySelectorAll(".element").forEach((el) => {
      this.elements[el.getAttribute("data-id")] = el;
    });
  }
  update() {
    for (let ID in this.elements) {
      __privateMethod(this, _CanvasElements_instances, updateElement_fn).call(this, parseInt(ID));
    }
  }
  static newPosition() {
    let max = 0;
    let found = false;
    document.querySelectorAll(".element").forEach((el) => {
      max = Math.max(max, el.offsetLeft + el.offsetWidth);
      found = true;
    });
    return max + (found ? 20 : 40);
  }
  static add(elementInput) {
    const left = _CanvasElements.newPosition();
    const html = `
        <div class="element" style="left:${left}px; top:40px" data-id="${elementInput.ID}">
            <button class="element__delete">×</button>
            <div class="element__img"></div>
            <div class="name"></div>
            <div class="description"></div>
        </div>`;
    document.querySelector(".container").insertAdjacentHTML("beforeend", html);
    const el = document.querySelector(`.element[data-id="${elementInput.ID}"]`);
    el.querySelector(".element__delete").addEventListener("click", _CanvasElements.onDelete);
    el.addEventListener("click", _CanvasElements.onClick);
    p.canvas.cElements.elements[el.getAttribute("data-id")] = el;
  }
  static onClick(e) {
    p.elementInput.open(parseInt(e.currentTarget.dataset["id"]));
    p.elementInput.load();
  }
  static onDelete(e) {
    e.stopPropagation();
    const ID = parseInt(e.currentTarget.closest(".element").dataset.id);
    _CanvasElements.deleteEntity(ID);
  }
  static deleteEntity(ID) {
    const el = document.querySelector(`.element[data-id="${ID}"]`);
    if (el) el.remove();
    delete p.canvas.cElements.elements[String(ID)];
    p.elements[ID] = null;
    p.bonds = p.bonds.filter((b) => b !== null && b.from !== ID && b.to !== ID);
    p.canvas.draw();
  }
  static updateBonds() {
    var _a;
    const svg = document.getElementById("bondsSvg");
    if (!svg) return;
    svg.innerHTML = "";
    const T = p.time;
    const container = document.querySelector(".container");
    if (!container || !((_a = p.bonds) == null ? void 0 : _a.length)) return;
    const NS = "http://www.w3.org/2000/svg";
    p.bonds.forEach((bond, idx) => {
      if (!bond) return;
      const start = bond.start.get(T);
      const end = bond.end.get(T);
      const visible = start !== null && T.get() >= start && (end === null || end == 0 || T.get() <= end);
      if (!visible) return;
      const fromEl = container.querySelector(`.element[data-id="${bond.from}"]`);
      const toEl = container.querySelector(`.element[data-id="${bond.to}"]`);
      if (!fromEl || !toEl) return;
      const x1 = fromEl.offsetLeft + fromEl.offsetWidth / 2;
      const y1 = fromEl.offsetTop + fromEl.offsetHeight / 2;
      const x2 = toEl.offsetLeft + toEl.offsetWidth / 2;
      const y2 = toEl.offsetTop + toEl.offsetHeight / 2;
      const hitLine = document.createElementNS(NS, "line");
      hitLine.setAttribute("x1", x1);
      hitLine.setAttribute("y1", y1);
      hitLine.setAttribute("x2", x2);
      hitLine.setAttribute("y2", y2);
      hitLine.setAttribute("stroke", "transparent");
      hitLine.setAttribute("stroke-width", "12");
      hitLine.style.cursor = "pointer";
      hitLine.addEventListener("click", () => p.bondInput.open(idx));
      svg.appendChild(hitLine);
      const line = document.createElementNS(NS, "line");
      line.setAttribute("x1", x1);
      line.setAttribute("y1", y1);
      line.setAttribute("x2", x2);
      line.setAttribute("y2", y2);
      line.setAttribute("stroke", "var(--accent)");
      line.setAttribute("stroke-width", "1.5");
      line.setAttribute("stroke-opacity", "0.55");
      line.style.pointerEvents = "none";
      svg.appendChild(line);
      const label = bond.label.get(T) || bond.type;
      if (label) {
        const text = document.createElementNS(NS, "text");
        text.setAttribute("x", (x1 + x2) / 2);
        text.setAttribute("y", (y1 + y2) / 2 - 5);
        text.setAttribute("text-anchor", "middle");
        text.setAttribute("fill", "var(--text-secondary)");
        text.setAttribute("font-size", "11");
        text.setAttribute("font-family", "system-ui, sans-serif");
        text.textContent = label;
        text.style.cursor = "pointer";
        text.addEventListener("click", () => p.bondInput.open(idx));
        svg.appendChild(text);
      }
    });
  }
};
_CanvasElements_instances = new WeakSet();
updateElement_fn = function(ID) {
  const T = p.time;
  const el = this.elements[ID];
  const entity = p.elements[ID];
  const nameEl = el.querySelector(".name");
  const descEl = el.querySelector(".description");
  const imgEl = el.querySelector(".element__img");
  const name = entity.getName(T) ?? "";
  if (nameEl.innerHTML !== name)
    nameEl.innerHTML = name;
  const desc = entity.getDescription(T) ?? "";
  if (descEl.innerHTML !== desc)
    descEl.innerHTML = desc;
  const imgUrl = "url('" + entity.getImg(T) + "')";
  if (imgEl.style.backgroundImage !== imgUrl)
    imgEl.style.backgroundImage = imgUrl;
  const start = entity.getStart(T);
  const end = entity.getEnd(T);
  const visible = start !== null && T.get() >= start && (end === null || end == 0 || T.get() <= end);
  el.style.opacity = visible ? "1" : "0";
  el.style.pointerEvents = visible ? "" : "none";
};
let CanvasElements = _CanvasElements;
class Canvas {
  constructor() {
    this.separation = 40;
  }
  /** When opening an existing or a new project binds all the CanvasElements to each respective element */
  loadProject() {
    document.querySelector(".container").querySelectorAll(".element").forEach((el) => el.remove());
    this.cElements = new CanvasElements();
    p.elements.forEach((entity, idx) => {
      if (entity === null) return;
      CanvasElements.add({ ID: idx });
    });
    this.draw();
  }
  draw() {
    this.cElements.update();
    CanvasElements.updateBonds();
  }
  addElement(elementInput) {
    CanvasElements.add(elementInput);
    this.draw();
  }
}
class Entity {
  constructor() {
    this.ID = null;
    this.type = "person";
    this.name = new TypeX();
    this.description = new TypeX();
    this.img = new TypeX();
    this.start = new TypeX();
    this.end = new TypeX();
  }
  setType(type) {
    this.type = type;
  }
  getType() {
    return this.type;
  }
  setName(name, timeX) {
    this.name.set(name, timeX);
  }
  getName(timeX) {
    return this.name.get(timeX);
  }
  setDescription(description, timeX) {
    this.description.set(description, timeX);
  }
  getDescription(timeX) {
    return this.description.get(timeX);
  }
  setImg(img, timeX) {
    this.img.set(img, timeX);
  }
  getImg(timeX) {
    return this.img.get(timeX);
  }
  setStart(start, timeX) {
    this.start.set(start, timeX);
  }
  getStart(timeX) {
    return this.start.get(timeX);
  }
  setEnd(end, timeX) {
    this.end.set(end, timeX);
  }
  getEnd(timeX) {
    return this.end.get(timeX);
  }
  static fromJSON(raw) {
    if (!raw) return null;
    const e = new Entity();
    e.ID = raw.ID;
    e.type = raw.type ?? "person";
    Object.assign(e.name, raw.name);
    Object.assign(e.description, raw.description);
    Object.assign(e.img, raw.img);
    Object.assign(e.start, raw.start);
    Object.assign(e.end, raw.end);
    return e;
  }
}
class ElementInput extends Entity {
  constructor() {
    super();
    this.controller = new ElementInputController();
    this.isNewElement = false;
  }
  new() {
    let T = p.time;
    this.setName("", T);
    this.setDescription("", T);
    this.setStart(p.time.get(), T);
    this.setEnd(0, T);
    this.setImg("", T);
    this.ID = 0;
  }
  /* Open an element input interface, if it's an existing element the corresponding data is passed*/
  open(idOpen) {
    if (p.elements[parseInt(idOpen)] !== void 0) {
      this.ID = idOpen;
      this.name = p.elements[idOpen].name.duplicate();
      this.description = p.elements[idOpen].description.duplicate();
      this.start = p.elements[idOpen].start.duplicate();
      this.end = p.elements[idOpen].end.duplicate();
      this.img = p.elements[idOpen].img.duplicate();
    } else {
      this.new();
    }
  }
  /* Load the element input box, showing the variables */
  load() {
    this.controller.View.boxInputElement.show();
    this.writeVariables();
    Focus.set("element");
  }
  unload() {
    this.controller.View.boxInputElement.hide();
    Focus.set("main");
    if (this.isNewElement) {
      p.canvas.addElement(this);
      this.isNewElement = false;
    }
  }
  /** Writes the variables from the data into the web page */
  writeVariables() {
    let T = p.time;
    this.controller.View.elementName.val(this.getName(T));
    this.controller.View.elementDescription.val(this.getDescription(T));
    this.controller.View.elementStart.val(this.getStart(T));
    this.controller.View.elementEnd.val(this.getEnd(T));
    this.controller.View.elementImg.val(this.getImg(T));
    this.controller.View.elementName.focus();
  }
  /** Reads the variables from the web page and writes it as data */
  readVariables() {
    let T = p.time;
    this.setName(this.controller.View.elementName.val(), T);
    this.setDescription(this.controller.View.elementDescription.val(), T);
    this.setStart(this.controller.View.elementStart.val(), T);
    this.setEnd(this.controller.View.elementEnd.val(), T);
    this.setImg(this.controller.View.elementImg.val(), T);
  }
  /* New elements are appended at the end of the public array,
     In existing elements are updated only the attributes with changed values */
  save() {
    let T = p.time;
    this.isNewElement = this.ID === 0;
    if (this.ID === 0) {
      let newElement = new Entity();
      newElement.setName(this.getName(T), T);
      newElement.setDescription(this.getDescription(T), T);
      newElement.setStart(this.getStart(T), T);
      newElement.setEnd(this.getEnd(T), T);
      newElement.setImg(this.getImg(T), T);
      this.ID = p.elements.push(newElement) - 1;
    } else {
      let currElement = p.elements[this.ID];
      if (currElement.getName(T) !== this.getName(T))
        currElement.setName(this.getName(T), T);
      if (currElement.getDescription(T) !== this.getDescription(T))
        currElement.setDescription(this.getDescription(T), T);
      if (currElement.getStart(T) !== this.getStart(T))
        currElement.setStart(this.getStart(T), T);
      if (currElement.getEnd(T) !== this.getEnd(T))
        currElement.setEnd(this.getEnd(T), T);
      if (currElement.getImg(T) !== this.getImg(T))
        currElement.setImg(this.getImg(T), T);
    }
  }
}
class Relation {
  constructor() {
    this.id = null;
    this.type = "";
    this.from = null;
    this.to = null;
    this.label = new TypeX();
    this.start = new TypeX();
    this.end = new TypeX();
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
class BondInput {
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
    this.controller.View.bondEnd.val("");
    this.controller.View.bondType.val("");
    this.controller.View.bondLabel.val("");
    this.controller.View.deleteBond.el.classList.add("hidden");
    this.controller.View.boxInputBond.show();
    Focus.set("bond");
  }
  open(idx) {
    this.id = idx;
    const bond = p.bonds[idx];
    const T = p.time;
    this._populateSelects();
    this.controller.View.bondFrom.el.value = bond.from;
    this.controller.View.bondTo.el.value = bond.to;
    this.controller.View.bondType.val(bond.type ?? "");
    this.controller.View.bondLabel.val(bond.label.get(T) ?? "");
    const startVal = bond.start.get(T);
    const endVal = bond.end.get(T);
    this.controller.View.bondStart.val(startVal ?? "");
    this.controller.View.bondEnd.val(endVal == 0 ? "" : endVal ?? "");
    this.controller.View.deleteBond.el.classList.remove("hidden");
    this.controller.View.boxInputBond.show();
    Focus.set("bond");
  }
  unload() {
    this.controller.View.boxInputBond.hide();
    Focus.set("main");
  }
  deleteBond() {
    if (this.id !== null) {
      p.bonds.splice(this.id, 1);
    }
    this.unload();
    p.canvas.draw();
  }
  _populateSelects() {
    const T = p.time;
    const fromSel = this.controller.View.bondFrom.el;
    const toSel = this.controller.View.bondTo.el;
    fromSel.innerHTML = "";
    toSel.innerHTML = "";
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
    r.to = parseInt(this.controller.View.bondTo.el.value);
    r.type = this.controller.View.bondType.val();
    const startVal = parseInt(this.controller.View.bondStart.val());
    const endVal = parseInt(this.controller.View.bondEnd.val()) || 0;
    r.start.set(isNaN(startVal) ? T.get() : startVal, T);
    r.end.set(endVal, T);
    r.label.set(this.controller.View.bondLabel.val(), T);
    if (!isEdit) {
      r.id = p.bonds.length;
      p.bonds.push(r);
    }
  }
}
class StoryEvent {
  constructor() {
    this.id = null;
    this.narrativeTime = 0;
    this.chronologicalTime = null;
    this.type = "";
    this.description = "";
    this.participants = [];
  }
  addParticipant(entityId, role) {
    this.participants.push({ entityId, role });
  }
  removeParticipant(entityId) {
    this.participants = this.participants.filter((p2) => p2.entityId !== entityId);
  }
  getParticipantsByRole(role) {
    return this.participants.filter((p2) => p2.role === role);
  }
  /** All events where a given entity participates (any role) */
  static forEntity(events, entityId) {
    return events.filter((ev) => ev.participants.some((p2) => p2.entityId === entityId));
  }
  static fromJSON(raw) {
    const ev = new StoryEvent();
    Object.assign(ev, raw);
    return ev;
  }
}
class Project {
  constructor() {
    __publicField(this, "UID");
    this.time = new TimeX();
    this.projectView;
    this.menu = new Menu();
    this.toolbox = new Toolbox();
    this.timeline = new Timeline();
    this.settings = new Settings();
    this.keyboard = new Keyboard();
    this.focus = new Focus();
    this.imageLoader = new ImageLoader();
    this.canvas = new Canvas();
    this.elements;
    this.elementInput = new ElementInput();
    this.bonds;
    this.events;
    this.bondInput = new BondInput();
  }
  /** Initiate a new project */
  static new() {
    p.UID = 0;
    p.time.set(1);
    p.settings.new();
    p.projectView = p.createNewProjectView();
    p.imageLoader.new();
    p.elements = [null];
    p.bonds = [];
    p.events = [];
    p.canvas.loadProject();
    p.bondInput.new();
    Focus.set("main");
    Menu.hide();
    Toolbox.show();
    Timeline.draw();
    Timeline.show();
  }
  static open(UID) {
    let projectData = Storage.getProject(UID);
    p.UID = UID;
    p.time.set(1);
    p.settings.load(projectData.settings);
    p.projectView = p.createNewProjectView();
    p.imageLoader.new();
    p.elements = (projectData.project.elements ?? [null]).map((el) => el === null ? null : Entity.fromJSON(el));
    p.bonds = (projectData.project.bonds ?? []).map((b) => Relation.fromJSON(b));
    p.events = (projectData.project.events ?? []).map((ev) => StoryEvent.fromJSON(ev));
    p.canvas.loadProject();
    p.bondInput.new();
    Focus.set("main");
    Menu.hide();
    Toolbox.show();
    Timeline.draw();
    Timeline.show();
  }
  createNewProjectSettings() {
    return {
      timeFormat: "episode"
    };
  }
  createNewProjectView() {
    return {
      showDeath: 1,
      showKilledBy: 1,
      showNames: 1
    };
  }
  /* Sets up all the controllers and the elements of the project */
  setUp() {
    Menu.bind();
    Settings.bind();
    Toolbox.bind();
    Timeline.bind();
    ElementInputController.bind();
    BondInputController.bind();
  }
  /** Starts the engine */
  start() {
    {
      Menu.show();
      Focus.set("menu");
    }
  }
}
const p = new Project();
p.setUp();
p.start();
