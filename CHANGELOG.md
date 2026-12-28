# Changelog

All notable changes to WhatsApp Blaster are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.0] - 2026-12-29

### Added

- Professional README with installation, usage, privacy, and
  responsible-use documentation.
- `LICENSE` (MIT), `CONTRIBUTING.md`, `CHANGELOG.md`, and `.gitignore`.
- Validation that the active tab is WhatsApp Web before sending, with a
  clear error message otherwise.
- Error handling around script injection.

### Changed

- Consistent **WhatsApp Blaster** branding across the manifest, popup, and
  documentation; all UI text is now in clear English.
- Repeat count is capped at 100 (enforced in the UI and in code).
- Popup footer now links to the author instead of a non-existent repository.

### Fixed

- Theme toggle and tab switching were implemented in an inline `<script>`,
  which Manifest V3's content security policy blocks in extension pages.
  The logic now lives in `popup.js`, so the theme toggle actually works and
  tab state (`aria-selected`, `hidden`) stays in sync.

### Removed

- Empty `content.js` and its `content_scripts` registration — sending is
  done entirely through `chrome.scripting`.
- The GitHub Pages deployment workflow, which served no purpose for a
  browser extension.

## [1.0.0]

### Added

- Initial release: line-by-line and repeat sending modes for WhatsApp Web
  with a liquid-glass popup UI.
