# ArcAtlas data and privacy

| Data | Where it lives | What changes when you share it |
| --- | --- | --- |
| Editable map, route, notes, and settings | In memory while editing; in your downloaded .plotmap.json after export | The recipient can read and edit embedded artwork, routes and notes. |
| Interface preferences | Browser local storage when available | They are not the authoritative saved project and are not a backup. |
| A view shared as PNG or Reader HTML/PDF | A file you export from the editor | The file can still reveal labels, written notes or displayed extras. Preview it before sharing. |
| Access to the hosted app | GitHub Pages handles ordinary web requests | Hosting provider behavior is separate from project storage. An offline copy does not make those hosting requests. |

The standalone application does not require an account or a project backend. It reads files you select; it does not automatically publish your plans. Never rely on disappearing visual content, a hidden route, or fog to protect material in the editable project. See [file format details](docs/project-format.md) and [security reporting](SECURITY.md).
