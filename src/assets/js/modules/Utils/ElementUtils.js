export default class ElementUtils {
    
    constructor(id = "") {
        if (id !== "") {
            this.el = ElementUtils.byID(id)
        }
    }

    show() {
        this.el.classList.remove('hidden')
    }

    hide() {
        this.el.classList.add('hidden')
    }

    ready(callback) {
        window.addEventListener('load', callback);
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

    static byID(el) {
        return document.getElementById(el);
    }
}