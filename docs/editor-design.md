# Editor design: one plan, three viewpoints

The editor borrows the language of cartography, but it is not a geographic information system. Scene markers live relative to a user-selected image, not to real-world coordinates. The canvas lets you arrange a narrative. The Reader makes the ordered scenes legible without the spatial clutter. Presentation controls what part of that narrative the audience sees next.

| Tool | Design purpose | An important trade-off |
| --- | --- | --- |
| Editor and Inspector | Place spatial context; edit the durable project | The placement flow is pointer-first. Use Reader or Finder when position is not the task. |
| Route helper | Bend a line without inserting a numbered scene | A helper can move the visible path while chapter order stays unchanged. |
| Finder and MiniMap | Recover a location or an item without changing the plan | Search matches and viewport state are not new points. |
| Reader | Show the currently selected route as human-readable chapters | An independent point may be associated by proximity; adjust the map or explain context in a note if this is misleading. |
| Presentation | Reveal a route one scene at a time and control the trail | A reveal mask affects the view, never the reachability of content in a shared editable file. |

```mermaid
flowchart LR
    Image["Local background image"] --> Editor["Editor + route inspector"]
    Editor --> Plan["Ordered steps + helper bends + independent context"]
    Plan --> Reader["Reader: chapters and nearby context"]
    Plan --> Present["Presentation: route-specific reveal"]
    Plan --> Saved["Editable .plotmap.json"]
    Reader --> Handout["Standalone HTML / browser print"]
    Present --> Snapshot["PNG view"]
```

## Design reviews worth running

Check that a route is identifiable by its name and sequence, not by color alone. After applying fog or a visibility preset, check whether a point is actually lost or simply not in the current view. Before sharing anything, decide whether the recipient needs to edit (project file), read a chapter sequence (Reader output), or see a particular frame (PNG). Test the actual exported file in a fresh window.

See the [walkthrough](../README.md#try-a-known-project-before-importing-your-own) for a small predictable route and the [architecture](architecture.md) for where to make changes.
