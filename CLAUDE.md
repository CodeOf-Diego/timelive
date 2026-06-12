# Timelive — Codebase Guide

## Project Overview

Timelive is a vanilla JavaScript web app for interactive timeline and family tree visualization. The core use case is exploring media (TV series, films) spoiler-free: entities (characters, events) and their attributes are stored with time-keyed values, so only information "known up to the current timeline position" is shown.

Homepage: `https://CodeOf-Diego.github.io/timelive`

---

## Build & Run

```bash
npm run watch    # Webpack watch mode (development)
npm run build    # Production bundle → dist/bundle.js
npm run deploy   # Build + deploy to GitHub Pages (gh-pages)
```

Open `index.html` directly in the browser (no dev server needed). The entry point is `src/assets/js/index.js`, bundled by Webpack 5 into `dist/bundle.js`.

---

## Architecture

The app uses an **MVC pattern with a central singleton orchestrator**.

```
src/assets/js/
├── index.js                      Entry — DOM ready → p.setUp() → p.start()
├── Project.js                    Singleton `p` — app state, lifecycle, event hub
├── TimeX.js                      Time value model (integer-based)
├── TypeX.js                      Temporal variable system (keyframe-based)
├── controllers/
│   ├── Menu.controller.js        Project list and selection
│   ├── Settings.controller.js    Project properties form
│   └── Toolbox.controller.js     Element creation tools
├── models/
│   ├── Menu.model.js             Menu state data
│   └── Settings.model.js        Settings state data
├── views/
│   ├── BaseView.js               Abstract base — DOM binding via CSS selectors
│   ├── Menu.view.js
│   ├── Settings.view.js
│   └── Toolbox.view.js
├── modules/
│   ├── Canvas/                   Renders elements on screen (Canvas, CanvasElements)
│   ├── Entities/                 Element data model + input form controller
│   ├── Focus/                    Active UI section state manager
│   ├── ImageLoader/              Async image loading
│   ├── Keyboard/                 Keyboard input routing (focus-aware)
│   ├── Timeline/                 Timeline navigation dropdown
│   └── Controllers/
│       └── BaseController.js     Abstract base — view/model wiring, show/hide helpers
└── utils/
    ├── Storage.js                localStorage wrapper
    └── Utils.js                  DOM helpers
```

### Central Singleton `p` (Project)

`p` is exposed as a global variable (`webpack.config.js` marks it as external). Every module receives or imports `p` to read/write shared state:

- `p.time` — current `TimeX` position
- `p.settings` — project metadata
- `p.elements`, `p.bonds` — entity collections
- UI handles: `p.canvas`, `p.keyboard`, `p.focus`, `p.timeline`, `p.menu`, `p.settings`, `p.toolbox`

All state changes and cross-module communication go through `p`.

---

## Core Abstractions

### TypeX — Temporal Variable

The key innovation. Stores a 1D variable whose value can change at different points in the timeline.

```js
// Internal structure: { timeX: value, ... }
// { 0: null, 10: "Ned Stark", 25: "Lord Stark" }
typeX.set(time, value)   // set value starting at time
typeX.get(time)          // get value at time
typeX.move(from, to)     // shift a region's start time
typeX.unset(time)        // remove a region
```

Each region is active from its start key up to (but not including) the next key. Region `0` always exists as the base (typically `null`).

### TimeX — Time Position

A thin wrapper around an integer representing the current timeline position. Used as the "cursor" for querying `TypeX` values.

### Element (Entity)

```js
{
  ID: number,
  name: TypeX,         // can change over time
  description: TypeX,
  img: TypeX,          // background image URL
  start: TypeX,        // when entity becomes visible
  end: TypeX           // when entity disappears
}
```

### Focus States

The `Focus` module tracks which section of the UI is active, routing keyboard events correctly:

| State | Active section |
|-------|---------------|
| `'menu'` | Project selection menu |
| `'main'` | Timeline view + toolbox |
| `'settings'` | Settings panel |
| `'element'` | Element create/edit form |

---

## Data Persistence

Projects are stored in `localStorage` under the key `'projects'`:

```js
{
  [UID]: {
    settings: { name, timeType, length, description, bgImage, tags, projectView },
    project:  { elements: [...], bonds: [...] }
  }
}
```

A project with `p.UID === 0` has never been saved. The UID is generated on first save.

---

## Keyboard Controls

| Context | Key | Action |
|---------|-----|--------|
| Main | `←` / `→` | Navigate timeline |
| Main | `N` | Create new element |
| Main | `Escape` | Open settings |
| Element form | `Tab` | Next field |
| Element form | `Enter` | Save |
| Element form | `Escape` | Cancel |
| Settings | `Escape` | Close |

---

## Key Files Quick Reference

| File | What it does |
|------|-------------|
| [src/assets/js/Project.js](src/assets/js/Project.js) | App orchestrator, project open/new lifecycle |
| [src/assets/js/TypeX.js](src/assets/js/TypeX.js) | Temporal variable — read this first to understand data model |
| [src/assets/js/TimeX.js](src/assets/js/TimeX.js) | Time cursor value object |
| [src/assets/js/modules/Canvas/Canvas.js](src/assets/js/modules/Canvas/Canvas.js) | Main render loop |
| [src/assets/js/modules/Entities/Element.js](src/assets/js/modules/Entities/Element.js) | Entity data model |
| [src/assets/js/modules/Focus/Focus.js](src/assets/js/modules/Focus/Focus.js) | UI focus/state manager |
| [src/assets/js/utils/Storage.js](src/assets/js/utils/Storage.js) | localStorage read/write |
| [webpack.config.js](webpack.config.js) | Build configuration |

---

## Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| webpack | 5.91.0 | Module bundler |
| webpack-cli | 5.1.4 | CLI for webpack |
| terser-webpack-plugin | 5.3.10 | Minification |
| url-parse | 1.5.10 | URL parsing utility |

No runtime framework. Pure vanilla JS + DOM APIs.
