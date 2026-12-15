# Contributing to ArcAtlas

The best changes preserve an author’s existing map while making one editing, reading, or presenting task easier. For a bug, start with the smallest project and exact sequence that reproduce it. For a feature, explain the task the existing toolbar cannot accomplish before proposing another option or new data field.

## Get a working baseline

1. Clone [ArcAtlas](https://github.com/brajesh31-dev/arcatlas), use Node.js 24, and run `npm ci`.
2. Run `npm test`. This rebuilds the standalone app and checks it against representative project fixtures.
3. Run `npx playwright install chromium`, then `npm run smoke`. On Linux where Playwright’s system packages are not installed, use `npx playwright install --with-deps chromium`. When you already have a compatible Chromium binary, you can supply its absolute path through `CHROMIUM_EXECUTABLE` for the smoke runner.
4. Open the newly built `index.html` or serve the repository locally for manual testing. The browser smoke script starts its own loopback server. Do not open a released archive expecting it to include your changes.

## Put the change in the right place

- DOM and accessible control labels: [index.template.html](index.template.html), [styles.css](src/styles.css), and the relevant controls under `src/`.
- Save/load policy: [serialization.js](src/serialization.js) and [state.js](src/state.js). Add a small regression case to [the fast checks](scripts/check.mjs) for any new rejection or normalization rule.
- Motion, viewport, route reveal: [renderer.js](src/renderer.js) or [presentation.js](src/presentation.js). Exercise existing route and context behavior in [Chromium smoke tests](scripts/smoke.mjs).
- Documentation: make examples match the real toolbar and feature set. Point to a small [test fixture](testdata/fixtures/) instead of embedding a large sample file or private map.
- Editor output: regenerate [index.html](index.html) when application code, template or styles change. Leave archived releases and historical screenshots alone unless maintenance specifically calls for touching them.

## Test what a user would notice

| If you change… | Demonstrate… |
| --- | --- |
| Map or route editing | Placement, inspector edits, undo/redo, a helper that does not create a chapter, and switching between two routes. |
| File handling | Save → reload the downloaded project; legacy schema-1 fixture stays readable; rejected input does not replace the current work. |
| Reader | Verify scene order on the active visible route and contextual extras. Download and open HTML to make sure user-entered text is treated as text. |
| Present | Check route progress is independent, relevant shortcut behavior, and that leaving the mode restores the editing workflow. |
| Styles and controls | Check at a narrower viewport, at browser zoom, by keyboard, and with at least one long label. Keep text alternatives or distinct labels where color alone could be ambiguous. |
| Docs | Run the steps on a fresh copy, verify fragments and links, and avoid claiming a feature or a release channel that is not verified. |

Start from a current clean checkout, preserve repository attribution, and use small, meaningful commits. Before asking for review, run `git diff --check` and `npm test`; when changing runtime interactions, include the browser smoke result as well. In the PR, describe the user problem, what changed, how it was verified, and any behavior you did not test. Check the [release runbook](docs/release-runbook.md) if the change affects shipped HTML or project compatibility.

## Feedback, conduct, and assets

Keep discussions focused on behavior and evidence. Do not include real story notes, uploaded maps, credentials, or tracking URLs in reproduction files. Ask permission before reposting anyone’s project or screenshot. Report sensitive concerns privately as described in [SECURITY.md](SECURITY.md). Review [LICENSE.md](LICENSE.md) before submitting borrowed art, documentation, or code: attribution and licensing are not removed just because a file is bundled into the generated HTML.
