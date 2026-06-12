export default class Storage {
    static getList() {
        let json = localStorage.getItem('projects') ?? '{}'
        return JSON.parse(json)
    }

    static save(UID, data) {
        let projects = Storage.getList()
        projects[parseInt(UID)] = data
        projects = JSON.stringify(projects)
        localStorage.setItem('projects', projects) 
    }

    static getProject(UID) {
        let list = Storage.getList()
        return list[UID] ?? false
    }
}