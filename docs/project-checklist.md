# ArcAtlas repository checklist coverage

| Applicable checklist area | Canonical project files |
| --- | --- |
| Identity and existing license | [README](../README.md) and [LICENSE](../LICENSE.md); keep original license and credits. |
| Getting started, guides and troubleshooting | [README](../README.md#quickstart-map-a-two-scene-route), [User guide](user-guide.md), [docs hub](README.md), [support](../SUPPORT.md). |
| Technical architecture and flow | [Architecture](architecture.md), [editor design](editor-design.md), [project format](project-format.md). |
| Browser, security, privacy and accessibility | [Testing](testing.md), [Security](../SECURITY.md), [Privacy](../PRIVACY.md), [Access and input](accessibility.md). |
| Community and maintenance | [Contributing](../CONTRIBUTING.md), [Code of Conduct](../CODE_OF_CONDUCT.md), [Roadmap](../ROADMAP.md), [issue and PR templates](../.github/). |
| Historical assets and deployments | [Release runbook](release-runbook.md), [Changelog](../CHANGELOG.md), and [archives](../releases/). |

ArcAtlas is a standalone static editor, not an API server, public npm package, or account-based cloud service. There is no need for token setup, a database schema, OpenAPI, Docker or a second package manager. Documentation explains the existing license, rather than imposing a different one. Keep historical downloads independent of the current source bundle.
