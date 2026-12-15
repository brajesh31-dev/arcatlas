# Security and privacy

## Reporting

Report a suspected vulnerability privately. If [GitHub private vulnerability reporting](https://github.com/brajesh31-dev/arcatlas/security/advisories/new) is available for this repository, use it. If it is not, open a public issue requesting a private contact channel without publishing reproduction material or the sensitive details. Do not post access tokens, proprietary project files, or maps with identifying information.

Include the editor version or commit, whether it was the Pages build or a local file, browser/OS, the smallest safe sample or a sanitized description, expected behavior, and the user impact. Useful examples include an embedded project causing unrequested network traffic, Reader export interpreting project notes as executable content, or a dependency advisory affecting the shipped app. Do not attach suspicious executable code to a public issue.

## Files and boundaries

- The current editor processes files in the browser. A saved project embeds the selected map and project data, and it may contain non-visible markers, real locations, and private notes.
- Project files do not provide permissions, encryption, redaction, or secure deletion. Hiding a route, disabling a point filter, or covering a region with fog does not strip data.
- The project importer expects embedded images, not network or file URLs; valid image syntax is not a guarantee about a file’s origin or contents.
- Only run standalone app HTML from a source you trust. An HTML file can execute code in the browser when opened; it is not equivalent to a plain project JSON.
- Use the current source or verified release when possible. Historical HTML copies don’t automatically receive fixes, and older archives are kept for historical reference rather than updated in place.

No scan or passing workflow on its own establishes that all risks are absent. Maintain browsers and development tooling, and review the contents of any project or export before sending it to someone else.
