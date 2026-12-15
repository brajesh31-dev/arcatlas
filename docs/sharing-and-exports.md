# Share an ArcAtlas story without losing the editable project

An ArcAtlas project has two parts that matter when you hand it to someone: the **working material** (embedded map, all route steps, independent points and notes) and the **view** you want them to see. Save the project for the first part. Export or print for the second part. Keep a tested source copy even if the final deliverable is only a picture.

## Choose the recipient and output

| Recipient | Suggested output | Before sending |
| --- | --- | --- |
| A collaborator who needs to edit routes | Editable `.plotmap.json` | Open the saved file in a fresh editor and confirm the map and scene notes are suitable for them. |
| Someone reading through chapters | Reader HTML | Open the standalone export, check chapter order and review visible notes and nearby markers. |
| An audience that only needs the current visual | PNG | Set the intended route and presentation visibility, export the canvas, then inspect the actual image. |
| A colleague keeping a printable record | Reader print, then Save as PDF if supported | Inspect the page breaks and browser headers or footers in print preview. |
| A presenter who must edit offline | Standalone editor HTML plus a tested project file | Try both together on the presentation device with the network turned off. |

```mermaid
flowchart TD
    A[Save and reopen the editable project] --> B{Does the recipient need to edit?}
    B -->|Yes| C[Review source map and all notes]
    C --> D[Send the editable project]
    B -->|No| E{Which view do they need?}
    E -->|Chapters| F[Open and review Reader HTML]
    E -->|Map| G[Inspect exported PNG]
    E -->|Print| H[Check print preview and PDF]
    F --> I[Send the inspected output]
    G --> I
    H --> I
```

## Worked example: share two scenes, keep the route shape

1. Load the [route fixture](../testdata/fixtures/route-with-helper.plotmap.json) through **Project → Load project**. It has two narrative stops and one helper point along the route. The helper shapes the map line; it is not a chapter.
2. Open **Reader** and check that you see **7 Start** and **8 End** in that order. If you are working with your own project instead, check route selection and the extras setting.
3. Export Reader HTML for a colleague who wants the chapter order. Open the downloaded output and confirm it still reads clearly without access to your editor and without helper points being inserted into the outline.
4. Return to the editor and export a PNG for a slide. Compare the downloaded image with what you intended to show. Folder contents and current panel text are not substitutes for inspecting the exported file.
5. Save your editable project and reopen it separately. Neither the PNG nor Reader HTML can reconstruct the original editable project.

## Keep private context out of a deliverable

Presentation fog, collapse controls and hidden routes are view settings, not permission controls. An editable file carries more than a screenshot. Do not send one if map artwork, scene coordinates, nearby markers or written notes are restricted. Split private planning into a separate copy that you can review. For Reader HTML, check whether extra context is included. For a static image, review the full image at native size rather than a small thumbnail.

If you import a project someone else sent, work from a copy first. Check that it opens and produces the intended result before replacing your last known-good project. See [the project format](project-format.md) for the embedded image and schema rules, and [the privacy guide](../PRIVACY.md) for broader data handling.

## Diagnose a failed export

| Problem | What to isolate |
| --- | --- |
| Download never appears | Look in the browser's download list, check whether the export was blocked and retry after closing unrelated modal windows. |
| Print view never opens | Check whether the print window was blocked. Confirm that Reader HTML still downloads independently. |
| Image is blank or much slower than expected | Try the small fixture first. A browser can hit a canvas size or memory limit on a large image even when map editing works. |
| A chapter is absent | Match the active route and its visibility, then verify it is a numbered step rather than a helper. |
| An editable import is rejected | Confirm you selected the project importer and are using a complete supported project file rather than an image or exported Reader document. |

Share only a small, sanitized repro through [support](../SUPPORT.md), or use the repository's public [issue templates](https://github.com/brajesh31-dev/arcatlas/issues/new/choose). Include the revision and browser. Do not attach private artwork or a complete real project to prove a file-format symptom.
