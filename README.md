# ArcAtlas

**Plan a story on a map, then walk someone through it one scene at a time.**

[Open the live editor](https://brajesh31-dev.github.io/arcatlas/) · [Browse releases](https://github.com/brajesh31-dev/arcatlas/releases) · [Report an issue](https://github.com/brajesh31-dev/arcatlas/issues/new/choose)

[![ArcAtlas tests](https://github.com/brajesh31-dev/arcatlas/actions/workflows/test.yml/badge.svg)](https://github.com/brajesh31-dev/arcatlas/actions/workflows/test.yml)
[![ArcAtlas Pages](https://github.com/brajesh31-dev/arcatlas/actions/workflows/pages.yml/badge.svg)](https://github.com/brajesh31-dev/arcatlas/actions/workflows/pages.yml)

ArcAtlas is a standalone browser editor for story maps. Use a map image as a canvas, place route steps and independent context markers, then read the story as an ordered outline or reveal the routes during a presentation. Save the editable project as a portable file; you do not need an ArcAtlas account.

[![ArcAtlas presentation with route progress and visibility controls](assets/screenshots/v1.3.0-01-presentation-sichtfeld-panel.jpg)](assets/screenshots/v1.3.0-01-presentation-sichtfeld-panel.jpg)

> Repository screenshots show v1.3.0 and may contain labels from an earlier build. The editor controls described below use the current English interface.

## Contents

- [Choose how to open ArcAtlas](#choose-how-to-open-arcatlas)
- [Quickstart: map a two-scene route](#quickstart-map-a-two-scene-route)
- [Plan alternate routes and present them](#plan-alternate-routes-and-present-them)
- [Choose the right save or export](#choose-the-right-save-or-export)
- [Controls and troubleshooting](#controls-and-troubleshooting)
- [Build, test, and understand the source](#build-test-and-understand-the-source)
- [Project guides](#project-guides)
- [License](#license)

## Choose how to open ArcAtlas

| I want to… | Use |
| --- | --- |
| Start immediately | [GitHub Pages](https://brajesh31-dev.github.io/arcatlas/) |
| Work without a network | Download the repository’s standalone [`index.html`](https://raw.githubusercontent.com/brajesh31-dev/arcatlas/main/index.html) and open the saved HTML file in a browser. If your browser saves it as text, check that the filename ends in `.html`. |
| Keep a historical version | See the [archived editor builds](releases/) and [older distribution files](dist/). These do not automatically receive main-branch fixes. |
| Change the editor | Clone the repository, install the dev tooling and build as described below. This is an application, not a public npm package. |

After opening the application, close the splash screen if it obscures the toolbar. The app bundle includes its scripts and styles. Local browser preferences can be unavailable for files opened with `file://`; saving and loading projects does not use that preferences store.

## Quickstart: map a two-scene route

**Input:** your own map image, such as `harbor.png`, with space for a harbor, a bend in the road and a hill.

1. Open **Project → Load map** and choose the image. Wait for it to display in the canvas.
2. Double-click the harbor and choose the **route** point type. Give the marker a label such as **Harbor departure**, a location, and a note about what happens there.
3. Add a second route marker at the road bend. Open its inspector and set **Helper point**. It should shape the line without counting as a numbered chapter.
4. Add a final route marker at the hill. Give it a label such as **Hill lookout**. Add a separate **Character** or **Event** marker beside that scene instead of treating the extra marker as another route step.
5. Open **Reader**. Expect two route chapters, in route order. Toggle extras to inspect nearby context. The route fixture below provides a small known example.
6. Use **Project → Save project**. Reopen the downloaded `.plotmap.json` through **Project → Load project** to verify the editable map, route, and notes round-trip.

No suitable map on hand? Download [this small test fixture](testdata/fixtures/route-with-helper.plotmap.json) as raw JSON and load it via **Project → Load project**. It contains three route points but two numbered steps (**Start**, **End**), starting at 7. Its background is a tiny test image, not production artwork.

## Plan alternate routes and present them

Open **Routes** to name and style different paths. Select a visible route before adding its next step so the new step goes to the intended path. Set color, line style, numbering, width, and arrows per route; an independent context marker is not bound to a route. Inspect map-wide context in [Finder with the MiniMap](assets/screenshots/v1.3.0-03-editor-finder-minimap.jpg), rather than searching point by point.

Open **Present** to advance through visible routes. A route’s progress is independent of the others; revealing two steps on one route does not reveal two steps on another. Use the visibility panel to adjust focus and trail. A hidden route or fogged region is a view choice, **not access control**. Keep private plans and spoilers out of any editable file you distribute.

## Choose the right save or export

| Output | What it is good for | What not to expect |
| --- | --- | --- |
| **Save project** (`.plotmap.json`) | Edit later, back up a scene plan, send the complete project to a collaborator | Not a sanitized share link. It includes the embedded image, points, labels, notes, route and project settings. |
| **PNG** | Capture the current canvas view | Does not make an editable project or capture the controls around the canvas. |
| **Reader HTML** | Share a standalone linear reading view | Not an editor or a copy of the full map. Review its notes and displayed extras before sharing. |
| **PDF** | Print the Reader layout or choose **Save as PDF** in the browser | Opens a print window; PDF availability, margins and page breaks are browser/OS-dependent. |

**There is no project autosave or cloud sync.** The app can remember some UI preferences in browser storage and warn about unsaved work; neither creates a project backup. Save deliberately before refreshing, switching builds, or replacing the map or project. See [the project format](docs/project-format.md) before hand-editing files.

## Controls and troubleshooting

| Symptom or task | What to do |
| --- | --- |
| Double-clicking does not add a marker | Load a map and close overlays. Double-click inside the image to open the type picker; a single click is not the placement gesture. |
| A curved path adds an unwanted chapter | Enable **Helper point** on the bend. If you intend a note or character independent of the route, use a context type instead. |
| A point or route disappears | Check the route visibility, point type filters, Presentation progress and viewport. Finder and MiniMap can help locate it. |
| Find a command quickly | Use **Ctrl+K**, **Cmd+K**, or **/** outside a text field. Use **Esc** to close the palette. |
| Presentation keyboard controls | **Right / Page Down** and **Left / Page Up** step the active route. **Home** resets, **End** shows all, and **Esc** exits Presentation when focus is not on a form control. |
| A project will not open | Confirm it is a valid schema-version-1 `.plotmap.json` created by ArcAtlas. Old Markdown, unrelated JSON, and external map links are not supported project inputs. Keep an untouched copy before troubleshooting. |
| Nothing downloads or prints | Check browser downloads. For printing, allow the Reader print window, then check the browser’s destination list. Re-export and open the output to verify it. |
| A large map is slow | Try a smaller local image, particularly if PNG export or Presentation stalls. Project files grow with the source image, and canvas limits vary by browser and device. |

## Build, test, and understand the source

The hosted workflow uses **Node.js 24**. From a clone:

```bash
npm ci
npm test
npx playwright install chromium
npm run smoke
```

Use `npm.cmd` and `npx.cmd` on Windows if PowerShell blocks the shorthand. The build generates the checked-in `index.html` from the template and ordered JavaScript/CSS under `src/`. Do not hand-edit the generated bundle. `npm test` runs the build, verifies the generated HTML and checks fixture normalization/round trips. `npm run smoke` drives a Chromium browser through map editing, saves, Reader, Finder, and Presentation. It does not establish universal browser compatibility.

```mermaid
flowchart LR
    A["Local map image / .plotmap.json"] --> B["File input and project parser"]
    B --> C["Normalized state and undo history"]
    C --> D["Canvas, DOM markers, and inspector"]
    C --> E["Finder, MiniMap, Reader and Presentation"]
    C --> F["Saved project / Reader HTML"]
    D --> G["PNG canvas export"]
```

## Project guides

- [User guide](docs/user-guide.md): map planning, route helpers, discovery, presenting, and sharing.
- [Project format](docs/project-format.md): schema, normalization, round trips, and file safety.
- [Architecture](docs/architecture.md): build and runtime flow, module ownership, and test boundaries.
- [Contributing](CONTRIBUTING.md): first change, meaningful commits, local checks, and what to include in a PR.
- [Security](SECURITY.md): reporting sensitive issues and handling project files.
- [Release runbook](docs/release-runbook.md) and [changelog](CHANGELOG.md): shipping a standalone build and confirming the deployed site.

## License

Copyright © 2026 Brajesh Kumar. The repository uses the terms in [LICENSE.md](LICENSE.md), **not MIT**. Check those terms for attribution, permitted uses, and when written permission is required. Use maps and other assets you have permission to use; importing them does not grant anyone redistribution rights.
