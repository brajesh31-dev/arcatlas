# ArcAtlas architecture

ArcAtlas is a single-page canvas editor with DOM-based controls and markers. The shipped editor has no server API. Node builds the HTML and runs checks; a browser reads local files and performs all draw and export operations.

## Build contract

[`scripts/build.mjs`](../scripts/build.mjs) reads [the HTML template](../index.template.html), CSS, and an explicitly ordered list of JavaScript files. Modules attach to the shared `globalThis.PM` namespace and are evaluated in that order. CSS and JS are injected into the template; the only output is the generated `index.html`. Preserve script dependency order when adding a module, edit the source modules rather than the generated file, and rebuild before committing the bundle.

| Area | Source | Contract |
| --- | --- | --- |
| State and history | [state.js](../src/state.js), [constants.js](../src/constants.js) | Normalize project snapshots and maintain undo/redo, route ownership and numbering. |
| Files and boot | [app.js](../src/app.js), [serialization.js](../src/serialization.js) | Read browser-selected files; validate project envelope and embedded-image shape; wire browser UI and project downloads. |
| Map and overlays | [renderer.js](../src/renderer.js), [point-ui.js](../src/point-ui.js), [point-inspector.js](../src/point-inspector.js), [minimap.js](../src/minimap.js) | Convert normalized data into canvas geometry and editable DOM controls; keep editor and overview coordinates in sync. |
| Search | [finder.js](../src/finder.js), [command-palette.js](../src/command-palette.js) | Find route, point, and command targets by query without duplicating canonical project state. |
| Reader | [exporters.js](../src/exporters.js), [reader.js](../src/reader.js) | Get the active visible route’s non-helper points and attach nearby context; render the modal and HTML/print layout. |
| Presentation | [presentation.js](../src/presentation.js) | Present route progress, visibility, nearby context and fog as transient view state. |

## File load and editor updates

```mermaid
sequenceDiagram
    actor U as Editor user
    participant A as Browser file handler
    participant N as Parser and normalizer
    participant S as Project store
    participant R as Renderer and controls
    U->>A: Choose .plotmap.json
    A->>N: Parse text and validate envelope
    alt Accepted project
        N-->>A: Normalized project
        A->>S: Replace current project
        S->>R: Notify subscribers
    else Invalid project
        N-->>A: Error
        A-->>U: Show invalid-project message
    end
```

The store owns the canonical state. Mutations enter through its methods, which normalize the result, record history where appropriate, and notify subscribers. Prefer `getState()` when you need a detached copy, and use `getLiveState()` read-only to avoid bypassing history and redraw notifications. User-facing UI preferences (e.g. toolbar state) and presentation display preference may use localStorage; that storage is distinct from project and history data.

## Checks and limits

Fast checks execute generated script in a Node VM and assert shape, serialization, and fixture behavior. Browser smoke adds interaction and download coverage on Chromium. Neither is a renderer-wide accessibility audit nor a guarantee about printing, large image limits, or third-party embedded project data. Revisit [the data format](project-format.md), [user workflow](user-guide.md), and [the package/deploy boundary](release-runbook.md) when those behaviors change.

## State lifetime and distribution

| Source | Consumers | Lifetime |
| --- | --- | --- |
| Project routes and points | Editor, Reader and Presentation | Normalized store and explicitly saved project |
| Layout and interface preferences | Toolbar, MiniMap and presentation view settings | Best-effort browser-local preferences, not autosave |
| Current reveal progress | Presentation overlay and derived output | Session/view state, not a data access rule |
| Generated editor | Local HTML opener and Pages | Immutable historical downloads are separate from main |

The [editor design guide](editor-design.md) explains why one project model has several views. Keep subscriptions one-way from store to renderer and use a store action when editing or adding history. Test a rejected load before altering the project, and compare a generated build from disk and via Pages whenever import, exports or packaging change. See [verification](testing.md) for the exact test boundary.
