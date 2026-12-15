# ArcAtlas

ArcAtlas is a lightweight browser tool for planning story routes, locations, characters, events, items, notes, and reading flow directly on a map. It runs as a standalone HTML app and can be used locally or via GitHub Pages.

Live version: https://brajesh31-dev.github.io/arcatlas/

## Screenshots

Click any screenshot to open it full size. Zum Vergroessern anklicken.

<p align="center">
  <a href="assets/screenshots/v1.3.0-01-presentation-sichtfeld-panel.jpg">
    <img src="assets/screenshots/v1.3.0-01-presentation-sichtfeld-panel.jpg" alt="ArcAtlas v1.3.0 presentation mode with visibility controls, route progress, and compact dock" width="900">
  </a>
</p>

<table>
  <tr>
    <td width="33%" valign="top">
      <a href="assets/screenshots/v1.3.0-02-presentation-route-progress.jpg">
        <img src="assets/screenshots/v1.3.0-02-presentation-route-progress.jpg" alt="Presentation route progress with guide-style visibility and independent faction progress">
      </a>
    </td>
    <td width="33%" valign="top">
      <a href="assets/screenshots/v1.3.0-03-editor-finder-minimap.jpg">
        <img src="assets/screenshots/v1.3.0-03-editor-finder-minimap.jpg" alt="Editor with Finder drawer, filtered results, pinned minimap, and active route context">
      </a>
    </td>
    <td width="33%" valign="top">
      <a href="assets/screenshots/v1.3.0-04-route-settings-expanded.jpg">
        <img src="assets/screenshots/v1.3.0-04-route-settings-expanded.jpg" alt="Expanded route settings with route colors, numbering, arrows, start values, styles, widths, and names">
      </a>
    </td>
  </tr>
  <tr>
    <td width="33%" valign="top">
      <a href="assets/screenshots/v1.3.0-05-splash-screen.jpg">
        <img src="assets/screenshots/v1.3.0-05-splash-screen.jpg" alt="ArcAtlas v1.3.0 splash screen">
      </a>
    </td>
    <td width="33%" valign="top">
      <a href="assets/screenshots/v1.3.0-06-point-type-picker.jpg">
        <img src="assets/screenshots/v1.3.0-06-point-type-picker.jpg" alt="Map-first point type picker for route points, places, characters, events, and items">
      </a>
    </td>
    <td width="33%" valign="top">
      <a href="assets/screenshots/v1.3.0-07-minimap-route-overview.jpg">
        <img src="assets/screenshots/v1.3.0-07-minimap-route-overview.jpg" alt="Pinned minimap with route overlay toggle and draggable viewport window">
      </a>
    </td>
  </tr>
  <tr>
    <td width="33%" valign="top">
      <a href="assets/screenshots/v1.3.0-08-options-menu.jpg">
        <img src="assets/screenshots/v1.3.0-08-options-menu.jpg" alt="Options menu with language, theme, wheel zoom, route settings, sliders, tooltips, and filter visibility preferences">
      </a>
    </td>
    <td width="33%" valign="top">
      <a href="assets/screenshots/v1.3.0-09-reader-finder-workflow.jpg">
        <img src="assets/screenshots/v1.3.0-09-reader-finder-workflow.jpg" alt="Reader, Finder, minimap, and route editing workflow open together for checking a long route">
      </a>
    </td>
    <td width="33%" valign="top">
      <a href="assets/screenshots/v1.3.0-10-language-options-minimap.jpg">
        <img src="assets/screenshots/v1.3.0-10-language-options-minimap.jpg" alt="Language dropdown, options menu, route controls, and pinned minimap in the blue theme">
      </a>
    </td>
  </tr>
</table>

Presentation Mode can reveal multiple visible routes step by step. Each route keeps its own progress, nearby context points can appear along the revealed path, and the visibility overlay keeps unexplored areas readable but visually pushed back.
### What is ArcAtlas?

ArcAtlas helps writers, gamemasters, worldbuilders, teachers, and map-heavy planners turn a map image into a structured story path. Add route points, helper points, context points, notes, locations, labels, and durations, then review the path in a Reader view.

### Features

- Load any map or image as the planning background.
- Add route, place, character, event, and item points.
- Draw one or more route lines with adjustable color, width, line style, numbering, visibility, and arrows.
- Use helper points to shape paths or branch without changing route numbering.
- Edit labels, locations, notes, duration, helper state, type, and deletion from the point menu.
- Toggle filters, labels, locations, notes, duration, edit buttons, route settings, and focus mode.
- Keep multi-route controls collapsed until you need to manage alternate paths.
- Tune point size, helper point size, map opacity, font size, and menu opacity without leaving the main toolbar.
- Present visible routes step by step with independent route progress, four compact view modes, keyboard navigation, and configurable visibility reveal.
- Undo/redo point and editing changes.
- Switch themes in Options.
- Save/load projects as versioned `.plotmap.json` files.
- Export the current view as PNG.
- Run from the generated standalone `index.html` without runtime CDN dependencies.
- Use the Reader modal for a linear route view, route/context editing, jump-to-map, HTML export, and PDF print flow.

### Project Format

The canonical app format is `.plotmap.json`. It stores the map image, settings, and all points in a round-trip-safe structure:

```json
{
  "schemaVersion": 1,
  "appVersion": "1.3.0",
  "map": {},
  "settings": {},
  "routes": [],
  "points": []
}
```

Legacy Markdown/old JSON import is intentionally not part of the main app anymore. Old projects can be converted later with a separate converter.

### How to Use

1. Open `index.html` or the live GitHub Pages version.
2. Load a map image.
3. Double-click the map to add points.
4. Edit points via the point menu `(=)`.
5. Save your work as `.plotmap.json`.
6. Export PNG or Reader HTML/PDF when needed.

### Development

```powershell
npm.cmd run build
npm.cmd test
npm.cmd run smoke
```

The app source lives in `src/`; `scripts/build.mjs` generates the standalone `index.html`.
Release notes, asset order, tagging, branch cleanup, and GitHub Pages checks are documented in [docs/release-runbook.md](docs/release-runbook.md).

### License

Indie devs and small studios may use and adapt this freely. Commercial use by larger companies (10+ employees) requires permission. See [LICENSE.md](LICENSE.md).

---

Brajesh Kumar - https://github.com/brajesh31-dev
