# ArcAtlas release runbook

ArcAtlas ships a standalone HTML editor. The private `package.json` exists for development tools; public npm is not part of this process. [GitHub Pages](https://brajesh31-dev.github.io/arcatlas/) deploys the latest successful build of `main`; a tag or GitHub Release is a separate, versioned distribution channel.

## Verify the exact candidate

Run with Node.js 24 from a clean checkout:

```bash
npm ci
npm test
npx playwright install chromium
npm run smoke
git diff --check
```

Use Playwright's `--with-deps` on Linux runners that need browser system packages. On Windows, use `npm.cmd` and `npx.cmd` if shell policy requires it. Run `npm run build` again and confirm it does not modify the candidate’s `index.html`.

Check the version in the app, changelog, release notes and standalone output. Test loading a map and fixture, route/Reader behavior, file saving/reload, Presentation and exports. Open the generated HTML from disk as well as over HTTP. If any browser or accessibility path is not tested, say so. Check issues, PRs and dependency evidence separately; passing CI does not establish that private GitHub alerts are clear.

## Ship a versioned release

When authorized, copy the generated `index.html` to the new `releases/ArcAtlas_vX.Y.Z.html` and add matching release notes. Keep old files and tags immutable. Use only release screenshots that can be redistributed. Once the release inputs and checks land, create a new annotated tag at the exact verified commit and attach the standalone HTML, notes and designated image to the GitHub Release. Download the public asset and compare its hash with the approved local file. Do not substitute an older archived build with the same internal version number.

## Verify Pages independently

The Pages workflow builds the editor and stages the generated HTML with `assets/`, `dist/`, `releases/`, and `versions/`. Find the run for the exact commit in [Pages Actions](https://github.com/brajesh31-dev/arcatlas/actions/workflows/pages.yml). Check the hosted version at its repository path, plus an asset and an archived download. If an old run failed, inspect the failed step and compare the target commit and later deployments before calling it a current blocker.

### If verification does not match the build

| Observation | Recheck | What to preserve |
| --- | --- | --- |
| The public editor loads but an older feature set appears | Confirm the successful Pages deployment points to the intended commit, then retry without the cached page. Inspect an archived download separately. | Keep the current release tag and archived HTML untouched. |
| The current page loads but an image or saved link fails | Check the staged relative path under the repository prefix and its case. Confirm the same file is present in the deployment artifact. | Keep public URLs stable unless a move is documented. |
| The standalone editor works over HTTP but not from disk | Confirm it is the generated self-contained HTML and open it outside the repository tree. Test loading a local project before changing the build. | Keep the shipped HTML available while diagnosing the candidate. |
| A release ZIP or HTML differs from the verified file | Download the actual asset and compare the hash again. If the public artifact is wrong, document it and prepare a corrective version. | Do not move a published tag or silently swap bytes. |

To check a downloaded file’s SHA-256, use `sha256sum FILE` on Linux, `shasum -a 256 FILE` on macOS, or `Get-FileHash FILE -Algorithm SHA256` in PowerShell. Compare the complete digest, not just the filename, size, or embedded version.

Record the exact source commit; test and browser outcomes; artifact names and checksums; the public URLs actually verified; and anything intentionally out of scope. Respect branch protection and do not delete branches with unique work. For v1.2.0, a tag alone did not mean the full archive, notes and release image were present. Verify each rather than assuming the presence of one proves the others.
