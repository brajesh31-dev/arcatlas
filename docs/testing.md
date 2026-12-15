# ArcAtlas verification guide

| Gate | How to run | Evidence |
| --- | --- | --- |
| Bundle and fixtures | `npm test` | The build produces the checked-in HTML, and schema/normalization fixtures load and round-trip. |
| Local documentation | `node scripts/check-docs.mjs` | Repository links, images and Markdown headings resolve. Does not make external HTTP requests. |
| Browser editing | `npx playwright install chromium`, then `npm run smoke` | Real desktop and narrow viewport Chromium, route editing, Finder, MiniMap, Reader, Presentation and downloads. |
| Offline artifact | Open generated HTML from disk, then load [the helper route fixture](../testdata/fixtures/route-with-helper.plotmap.json) | Editor opens without a server; two Reader chapters remain despite three route points. |
| Deployment | Review exact SHA in [Actions](https://github.com/brajesh31-dev/arcatlas/actions), compare deployed HTML and then open a linked resource | A green unrelated workflow or an old cached page is not evidence. |

Use Node.js 24 and a clean install for the reproduction. The browser CI uses Ubuntu 24.04 for the Playwright runner and does not certify every browser or screen reader. Report timeout location, viewport, browser version and file/version rather than rerunning indefinitely. Tests should assert the durable outcome: chapter order, project preservation, or parsed output. For capture, print and files, inspect the generated result, not just a click event.
