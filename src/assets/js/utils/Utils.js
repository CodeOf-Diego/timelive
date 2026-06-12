export default class Utils {
    
    constructor(id = "") {
        if (id !== "") {
            this.el = Utils.byID(id)
        }
    }

    show() {
        this.el.classList.remove('hidden')
    }

    hide() {
        this.el.classList.add('hidden')
    }

    ready(callback) {
        this.el.addEventListener('load', callback);
    }

    /** Adds an onClick event to the main element of the class, if specified */
    onClick(callback) {
        this.el.addEventListener('click',callback);
    }
    
    onChange(callback) {
        this.el.addEventListener('change',callback);
    }

    focus() {
        this.el.focus()
    }

    val(value = null) {
        if (value === null)
            return this.el.value
        this.el.value = value
    }


    static byID(elementId) {
        return document.getElementById(elementId);
    }
}