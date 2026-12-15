# ArcAtlas user guide

Use the [live editor](https://brajesh31-dev.github.io/arcatlas/) or open a downloaded copy of `index.html`. Built HTML is the app itself; a `.plotmap.json` is the project you open through its toolbar. Keep copies of both if you need to reopen a particular version offline.

## Work from the map outward

1. Load a map via **Project → Load map**. Use an image you may copy into the resulting project. If you already have a project, **Load project** is the better choice: it opens the map, routes, points, and configuration together.
2. Double-click the map to open the point-type picker. Use **route** for ordered story beats and free-standing types for places, characters, events, and items.
3. Use the point inspector to edit the marker label, note, location, and duration. Aim for a short label that remains readable on the map; put full scene detail in the note.
4. Add helper markers where the line needs a bend without a new story beat. If a line crosses the wrong route or a point appears in the wrong Reader sequence, inspect its route assignment and order before changing visibility.
5. Save from **Project**. The downloaded file is your backup. Check your download folder and open a copy to verify it, particularly before a presentation.

## Find the right view

- **Editor:** check placement, point types, labels, filters, and the full route line. Open the Routes panel to compare alternate paths and their styles.
- **Finder:** search for data you remember rather than scanning the canvas. Use its map navigation and inspection controls to confirm which marker you found.
- **MiniMap:** recover orientation after zooming and move the viewport. It is useful when you need to find a distant route without losing the current zoom.
- **Reader:** review the active visible route as a list. Helpers are omitted; context points can appear beside their nearest numbered step. As this is a distance-based rule, a context point can land beside a different chapter than you intended. Move the point or revise the note to make its meaning clear.
- **Present:** reveal numbered steps for the selected route. Different routes keep different progress. Use the visibility panel to decide how much unrevealed map and prior trail the audience should see. End the presentation to return to planning.

## Example: run an alternate ending

Set up a path named **Harbor to hill** and a second named **Harbor to fort**. Choose distinct colors, but keep the names visible so you can identify paths without relying on color. Add story beats on each active route. Use a helper between scene markers when the route needs to avoid crossing the water. Use an Event marker for a weather change near the fork rather than adding it as a story step on both paths.

In **Reader**, select each path through the editor and check its scene order. In **Present**, step one route forward, switch routes, and check that the second starts at its own progress. For a handout, print only the intended Reader path and review the preview. For a collaborator who needs the whole planning canvas, share the project file and an explicit note about what parts are sensitive.

## If output does not match the editor

A PNG is a canvas snapshot, while Reader HTML and PDF are a reading document. They differ from the editable project by design. Desktop double-click placement is the primary map-editing flow; test your actual device and input mode if you plan to make changes live. Keyboard commands support finding, reviewing, and presenting, but using those commands is not proof that all map-authoring actions have keyboard equivalents.

If an image fails, first try a small PNG from your computer. If a project fails, keep the original and check the [file shape](project-format.md). If only the print action fails, check for a browser-blocked window or an unavailable PDF destination. For a reproducible problem, open a [GitHub issue](https://github.com/brajesh31-dev/arcatlas/issues/new/choose) with the version, browser and OS, smallest safe sample, steps, expected result, and actual result.

## Screenshots by workflow

These are existing v1.3.0 screenshots; earlier labels can differ from the current English UI.

| Workflow | Screenshot |
| --- | --- |
| Add a marker | [Map point-type picker](../assets/screenshots/v1.3.0-06-point-type-picker.jpg) |
| Compare lines | [Expanded route settings](../assets/screenshots/v1.3.0-04-route-settings-expanded.jpg) |
| Recover map position | [MiniMap route overview](../assets/screenshots/v1.3.0-07-minimap-route-overview.jpg) |
| Review a chapter | [Reader and Finder](../assets/screenshots/v1.3.0-09-reader-finder-workflow.jpg) |
| Show a path to an audience | [Presentation progress](../assets/screenshots/v1.3.0-02-presentation-route-progress.jpg) |
