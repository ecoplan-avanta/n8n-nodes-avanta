# Changelog

All notable changes to the n8n-nodes-avanta package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.81] - 2026-12-01

### Added
- AVANTAN8N-61 Umstellung von whitelist API Endpunkten

### Added
- AVANTAN8N-61 avanta Version 3.9: Company Deactivate und Company SKU Delete nutzen ab 3.9 die umbenannten Allowlist-Endpunkte (AVANTA-5295). Neue Node-Version 1.2; bestehende Nodes der Version 1.1 bleiben auf avanta 3.8

## [0.1.80] - 2026-11-01

### Added
- AVANTAN8N-59 Einstellung „avanta Version“ und Kundengruppe(n) bei Company Create je nach avanta-Version

## [0.1.79] - 2026-10-26

### Changed
- n8nNodesApiVersion auf 1 (n8n 2.44 unterstützt nur API-Version 1)

## [0.1.78] - 2026-08-19

### Added
- AVANTAN8N-55 n8n - Extension einreichen

## [0.1.77] - 2026-08-14

### Added
- AVANTAN8N-55 n8n - Extension einreichen

## [0.1.76] - 2026-08-14

### Added
- AVANTAN8N-55 n8n - Extension einreichen

## [0.1.75] - 2026-08-14

### Added
- AVANTAN8N-55 n8n - Extension einreichen

## [0.1.74] - 2026-07-22

### Added
- AVANTAN8N-57 Download-Node um getAll für Items und Kategorien erweitern

## [0.1.73] - 2026-06-08

### Changed
- Version update

## [0.1.72] - 2026-06-08

### Added
- AVANTAN8N-55 n8n - Extension einreichen

## [0.1.71] - 2026-05-15

### Added
- AVANTAN8N-54 Produkt Media Gallery // Default Wert bei "types" sollte leeres Array sein

## [0.1.70] - 2026-04-30

### Added
- AVANTAN8N-40 Node Erweiterung - create/update und getAll Aktionen für die Berichtstypen Angebotsanfragen, Retouren und Tickets

## [0.1.69] - 2026-04-27

### Added
- AVANTAN8N-53 Product Node: Stockitem als JSON

## [0.1.68] - 2026-04-24

### Fixed
- fix vulnerabilities

## [0.1.67] - 2026-04-24

### Added
- Add dataflowId parameter to bulk API requests

## [0.1.66] - 2026-04-22

### Added
- AVANTAN8N-40 Node Erweiterung - create/update und getAll Aktionen für die Berichtstypen Angebotsanfragen, Retouren und Tickets

## [0.1.65] - 2026-04-21

### Added
- AVANTAN8N-40 Node Erweiterung - create/update und getAll Aktionen für die Berichtstypen Angebotsanfragen, Retouren und Tickets

## [0.1.64] - 2026-03-27

### Added
- AVANTAN8N-52 ServiceCenter Node: document_files als JSON

## [0.1.63] - 2026-03-25

### Changed
- modify README.md
- modify README.md

## [0.1.62] - 2026-03-16

### Added
- add automatic github release notes

## [0.1.61] - 2026-03-16

### Added
- add automatic github release notes

## [0.1.60] - 2026-03-16

### Added
- added automatic changelog

### Changed
- Added CHANGELOG.md and README.md to npm package files array

## [0.1.59] - 2026-03-16

### Changed
- Version publishing workflow improvements

## [0.1.58] - 2026-03-16

### Added
- Added CHANGELOG.md to document version history
- Updated README.md with changelog reference

## [0.1.57] - 2026-03-13

### Changed
- Updated CHANGELOG.md and README.md for version consistency

## [0.1.56] - 2026-03-13

### Changed
- Migrated publishing from GitLab to GitHub
- Updated CI/CD pipeline for GitHub Actions

## [0.1.55] - 2026-03-13

### Changed
- Publishing configuration updates

## [0.1.54] - 2026-03-13

### Changed
- Publishing configuration updates

## [0.1.53] - 2026-03-13

### Changed
- Publishing configuration updates

## [0.1.52] - 2026-03-13

### Changed
- Publishing configuration updates

## [0.1.51] - 2026-03-13

### Changed
- Publishing configuration updates

## [0.1.50] - 2026-03-13

### Changed
- Publishing configuration updates

## [0.1.49] - 2026-03-13

### Changed
- Publishing configuration updates

## [0.1.48] - 2026-03-13

### Changed
- Publishing configuration updates

## [0.1.47] - 2026-03-13

### Changed
- Publishing configuration updates

## [0.1.46] - 2026-03-13

### Changed
- Publishing configuration updates

## [0.1.45] - 2026-03-13

### Changed
- Initial GitHub publishing setup

## [0.1.44] - 2026-03-06

### Added
- AVANTAN8N-26: Permission management for n8n-node (Übergabe von Berechtigungen)

## [0.1.43] - 2026-03-03

### Fixed
- Product node - Import of download as URL type now possible

## [0.1.42] - 2026-02-25

### Added
- Debug mode for API requests

## [0.1.41] - 2026-01-27

### Fixed
- AVANTAN8N-48: Fixed error when using Additional Fields -> Dynamic Custom Attributes -> UI Collection in Product create/update

## [0.1.40] - 2026-01-27

### Fixed
- AVANTAN8N-47: Fixed company deactivation functionality

## [0.1.39] - 2026-01-20

### Changed
- GitLab CI setup improvements

## [0.1.38] - 2026-01-20

### Changed
- GitLab CI setup improvements

## [0.1.37] - 2026-01-20

### Changed
- GitLab CI setup

## [0.1.36] - 2026-01-15

### Changed
- AVANTA-4494: Extended ProductRepository hash logic

## [0.1.35] - 2025-12-15

### Added
- AVANTAN8N-22: Category synchronization support

## [0.1.34] - 2025-12-11

### Changed
- AVANTAN8N-22: Category synchronization improvements

## [0.1.33] - 2025-12-10

### Added
- AVANTA-4428: Product links support for Create/Update Product operation

## [0.1.32] - 2025-12-09

### Added
- AVANTAN8N-41: Extension attributes support for companyUser

## [0.1.31] - 2025-12-08

### Fixed
- AVANTAN8N-39: Corrected readonly field label in address creation

## [0.1.30] - 2025-12-08

### Added
- AVANTA-4415: Weight field support for Create/Update Product operation

### Changed
- AVANTAN8N-38: Improved saving of Servicecenter reports

## [0.1.29] - 2025-12-05

### Added
- AVANTA-4415: Weight support for product operations

### Changed
- AVANTAN8N-38: Better storage handling for Servicecenter reports

## [0.1.28] - 2025-12-01

### Fixed
- Minor fixes in create.operation.ts

## [0.1.27] - 2025-11-28

### Added
- AVANTAN8N-23: Bill of Materials (BOM) synchronization support

## [0.1.26] - 2025-11-19

### Added
- External category IDs support for Create/Update Product operation

## [0.1.25] - 2025-11-17

### Added
- External category IDs support for product operations

## [0.1.24] - 2025-11-06

### Added
- AVANTAN8N-25: Extended tracking functionality

## [0.1.23] - 2025-11-04

### Changed
- AVANTAN8N-21: Improved action sorting with prefix system

## [0.1.22] - 2025-10-31

### Added
- WASHTEC-1816: Customer import functionality for live environment

## [0.1.21] - 2025-10-28

### Added
- AVANTA-4275: External category IDs for product operations

## [0.1.20] - 2025-10-23

### Added
- AVANTA-4275: External category IDs support

## [0.1.19] - 2025-10-02

### Changed
- WASHTEC-1649: V3 Migration support for DEV environment

## [0.1.18] - 2025-09-08

### Added
- AVANTAN8N-10: Company restrict functionality
- AVANTAN8N-11: Downloads support

## [0.1.17] - 2025-08-20

### Changed
- AVANTAN8N-18: n8n community node verification improvements

## [0.1.16] - 2025-08-20

### Changed
- AVANTAN8N-18: Community node verification

## [0.1.15] - 2025-08-20

### Changed
- AVANTAN8N-18: Community node verification

## [0.1.14] - 2025-08-20

### Changed
- AVANTAN8N-18: Community node verification

## [0.1.13] - 2025-08-18

### Added
- AVANTAN8N-5: Contact person management
- AVANTAN8N-11: Downloads functionality

## [0.1.12] - 2025-07-31

### Added
- AVANTAN8N-3: Sales Organization support
- AVANTAN8N-12: Company groups management
- AVANTAN8N-13: Company roles management
- AVANTAN8N-8: Servicecenter integration
- AVANTAN8N-5: Contact person operations
- AVANTAN8N-9: Company SKU support
- AVANTAN8N-6: Product import preparation

## [0.1.11] - 2025-07-11

### Added
- WASHTEC-1743: Debitor address import for PreDev

## [0.1.10] - 2025-07-02

### Added
- AVANTAN8N-4: Extended company functionality

## [0.1.9] - 2025-06-24

### Added
- AVANTAN8N-7: SSL ignore and timeout configuration options
- WASHTEC-1737: Sales user import for PreDev

## [0.1.8] - 2025-05-08

### Fixed
- Small address fixes

## [0.1.7] - 2025-05-08

### Fixed
- Allow null values for first name and last name fields

## [0.1.6] - 2025-05-08

### Fixed
- Allow null values for first name and last name fields

## [0.1.5] - 2025-05-07

### Added
- AVANTA-3886: New API endpoint "/V1/avanta/redoc/interfaceMetaData" for reading extension attributes
- Initial npm package setup

## [0.1.0] - 2025-03-19

### Added
- Initial release
- Basic Avanta API integration
- Company management operations
- Address management operations
- User management operations
- Basic authentication support

---

## Release Notes Best Practices

### Recommended Workflow for Future Releases

1. **Before each release:**
   - Update the `[Unreleased]` section with all changes since the last release
   - Categorize changes under: `Added`, `Changed`, `Deprecated`, `Removed`, `Fixed`, `Security`

2. **During release:**
   - Move `[Unreleased]` content to a new version section
   - Add the release date in format `YYYY-MM-DD`
   - Update version in `package.json`
   - Commit CHANGELOG.md together with version bump

3. **Automation options:**
   - Use `standard-version` or `semantic-release` npm packages
   - Configure GitHub Actions to auto-generate release notes
   - Use conventional commits for automatic changelog generation

### Conventional Commits Format (Recommended)

```
<type>(<scope>): <description>

[optional body]

[optional footer(s)]
```

Types:
- `feat`: New feature (maps to Added)
- `fix`: Bug fix (maps to Fixed)
- `docs`: Documentation changes
- `style`: Code style changes
- `refactor`: Code refactoring (maps to Changed)
- `perf`: Performance improvements
- `test`: Test additions/changes
- `chore`: Maintenance tasks

Example:
```
feat(product): add external category IDs support

AVANTAN8N-25
```
