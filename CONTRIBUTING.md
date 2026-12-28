# Contributing to WhatsApp Blaster

Thanks for your interest in improving WhatsApp Blaster. Contributions of all
sizes are welcome — bug reports, fixes, documentation, and small features.

## Ground rules

- **Keep it dependency-free.** The extension is plain HTML, CSS, and
  JavaScript with no build step. Please don't add frameworks or bundlers.
- **Keep permissions minimal.** New permissions (`host_permissions`,
  `storage`, `tabs`, …) need a clear justification in the pull request.
- **No tracking.** No analytics, telemetry, or network calls of any kind.
- **Respect the design.** The liquid-glass popup style is intentional;
  refine it, don't replace it without discussion.
- **Responsible use only.** Changes whose purpose is harassment, evading
  WhatsApp's abuse detection, or mass unsolicited messaging will not be
  merged.

## Getting set up

1. Fork and clone the repository.
2. Open `chrome://extensions/`, enable **Developer mode**, and click
   **Load unpacked** on your clone.
3. After editing, click the **reload** icon on the extension card to test
   your changes on [WhatsApp Web](https://web.whatsapp.com).

## Pull requests

- One focused change per pull request, with a clear title.
- Describe **what** changed and **why**, and note how you tested it.
- Update `CHANGELOG.md` under an *Unreleased* heading.
- Bump the version in `manifest.json` only for release pull requests.

## Reporting bugs

Open an issue with:

- Chrome version and operating system
- Steps to reproduce
- What you expected vs. what happened
- Any errors from the popup or page console (`F12`), if available

Please don't include private chat content or phone numbers in reports.
