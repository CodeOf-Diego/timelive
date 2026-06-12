import LZString from 'lz-string';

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

    static encodeHash(data) {
        return 'v1/' + LZString.compressToEncodedURIComponent(JSON.stringify(data));
    }

    static decodeHash() {
        const hash = location.hash.slice(1);
        if (!hash.startsWith('v1/')) return null;
        try {
            return JSON.parse(LZString.decompressFromEncodedURIComponent(hash.slice(3)));
        } catch {
            return null;
        }
    }
}