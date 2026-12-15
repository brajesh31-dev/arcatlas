# ArcAtlas project format

Use a `.plotmap.json` file for a portable, editable ArcAtlas project. It is not the same as a Reader HTML export or the app’s standalone HTML. A project can be copied between the browser-hosted edition and a compatible offline build without copying browser storage.

## Top-level records

| Key | Role |
| --- | --- |
| `schemaVersion` | Numeric format identifier. This editor reads `1`; it rejects unknown versions rather than guessing a migration. |
| `appVersion` | The producer’s application version. Saving writes the current editor’s version; an older appVersion alone does not disqualify a valid schema-1 file. |
| `map` | `name`, embedded `dataUrl`, `width`, and `height`. ArcAtlas-created projects embed the map, rather than pointing to the source image’s disk location. An empty map has no image data. |
| `settings` | Editor view configuration such as zoom, pan, point sizing, theme, active route, and point filters. These are distinct from browser-local interface preferences. |
| `routes` | Route identity, title, visibility, numbering, line style, width, and arrows. |
| `points` | Ordered collection of route and context markers. Loading requires this to be an array. |

A minimal empty project is:

```json
{
  "schemaVersion": 1,
  "map": { "name": "", "dataUrl": "", "width": 0, "height": 0 },
  "settings": {},
  "routes": [],
  "points": []
}
```

The normalizer fills the omitted version and settings and supplies a default route. Use [the route-helper fixture](../testdata/fixtures/route-with-helper.plotmap.json) for a complete example with embedded image data and markers.

## Coordinates, identity, and order

Point records contain `id`, `type`, `x`, `y`, `label`, `note`, `location`, `duration`, `helper`, and `routeId`. Coordinates are normalized fractions, independently clamped to 0–1. `x=0` refers to the left edge and `y=0` to the top. They are not latitude/longitude, screen pixels, or a route-distance measure.

- Keep route and point IDs non-empty and unique when creating a file programmatically. Route IDs link to route points; a route reference not found in the normalized project falls back to the first route.
- Context points (places, characters, events, and items) have no route ID. Reader assigns these to the closest numbered point of the active route using Euclidean distance in normalized coordinate space. This is not a geographic or narrative relationship.
- Order in `points` determines order along a route, after filtering out points on other routes. Helper route points affect line geometry but do not create Reader chapters.
- `startNumber` sets a route’s first displayed step value. Turning off labels/numbering does not remove the route steps from the project.
- The importer is not a complete schema validator for handcrafted files. It fills defaults and coerces many values; save and reopen a copy before relying on the result.

## Embedded map and interoperability

For imported files, provide an empty map or ArcAtlas-style `data:image/...;base64,...` content. Remote URLs and local-file references are not valid embedded assets. The import check validates the URL representation, not whether every image decoder will accept its bytes. Image dimensions stored in the project are not a guarantee that a particular browser can render it.

Current saves rewrite the file to ArcAtlas’s normalized shape. Do not treat arbitrary unknown fields or array ordering changes made by another editor as stable across versions. Preserve a source copy when performing migrations, and use Git or a separate archive if you need history. The current editor does not import old Markdown or arbitrary historical JSON formats.

## Backups and disclosures

Keep a copy from before major route edits. A project file exposes the original embedded image and all project data, including route notes and markers hidden in the chosen view. Presentation fog is not redaction. Prefer a reviewed Reader HTML or PNG for a smaller disclosure surface, and open that export before sharing it. See [Security](../SECURITY.md) for reporting unexpected network requests or unsafe rendering.
