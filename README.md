<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:075E54,55:128C7E,100:25D366&height=190&section=header&text=WhatsApp%20Blaster&fontSize=52&fontColor=ffffff&animation=fadeIn&fontAlignY=36&desc=Multi-message%20sender%20for%20WhatsApp%20Web&descAlignY=58&descSize=17" alt="WhatsApp Blaster" width="100%" />

<img src="icon.png" alt="WhatsApp Blaster icon" width="110" />

<br />

[![Manifest V3](https://img.shields.io/badge/Manifest-V3-075E54?style=for-the-badge&logo=googlechrome&logoColor=white)](manifest.json)
[![Chrome](https://img.shields.io/badge/Chrome-Extension-128C7E?style=for-the-badge&logo=googlechrome&logoColor=white)](#installation)
[![Version](https://img.shields.io/badge/Version-1.1.0-25D366?style=for-the-badge)](CHANGELOG.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-075E54?style=for-the-badge)](LICENSE)

[![GitHub stars](https://img.shields.io/github/stars/saeed-io/WhatsApp-Blaster?style=flat-square&color=25D366)](https://github.com/saeed-io/WhatsApp-Blaster/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/saeed-io/WhatsApp-Blaster?style=flat-square&color=128C7E)](https://github.com/saeed-io/WhatsApp-Blaster/network/members)
[![Last commit](https://img.shields.io/github/last-commit/saeed-io/WhatsApp-Blaster?style=flat-square&color=075E54)](https://github.com/saeed-io/WhatsApp-Blaster/commits/main)

**Send a list of messages line by line — or repeat one message — straight from a clean popup on WhatsApp Web.**

[Installation](#installation) · [Usage](#usage) · [Features](#features) · [Privacy](#privacy--permissions) · [Responsible use](#responsible-use) · [Contributing](CONTRIBUTING.md)

</div>

---

## Overview

WhatsApp Blaster is a lightweight **Manifest V3 Chrome extension** for
[WhatsApp Web](https://web.whatsapp.com). Open a chat, open the popup, and
send multiple messages without pressing Enter after every line.

It runs entirely in your browser: no servers, no accounts, no tracking, and
no data ever leaves your machine.

## Features

| | Feature | Description |
|---|---|---|
| 📋 | **Line-by-line mode** | Paste or type a list — every line is sent as its own message, in order. |
| 🔁 | **Repeat mode** | Send one message a chosen number of times (1–100). |
| 🎨 | **Liquid-glass UI** | Frosted-glass popup with a light/dark theme toggle that remembers your choice. |
| 🧭 | **Tab-based popup** | Both modes one click apart, with proper keyboard and screen-reader semantics. |
| 🛡️ | **Minimal permissions** | Only `scripting` + `activeTab` — it can only act on the tab you are looking at. |
| ⚡ | **Zero dependencies** | Plain HTML, CSS, and JavaScript. Nothing to build, nothing to install. |

## Installation

> The extension is not on the Chrome Web Store yet, so it is loaded manually
> in Developer Mode. This takes under a minute.

1. **Download** this repository — click **Code → Download ZIP** above, or clone it:
   ```bash
   git clone https://github.com/saeed-io/WhatsApp-Blaster.git
   ```
2. **Unzip** it (if you downloaded the ZIP) to a folder you will keep.
3. Open Chrome and go to `chrome://extensions/`.
4. Turn on **Developer mode** (top-right corner).
5. Click **Load unpacked** and select the extension folder.
6. Pin **WhatsApp Blaster** from the puzzle-piece menu for quick access.

<details>
<summary><b>Roman Urdu mein installation</b></summary>

<br />

1. Upar **Code → Download ZIP** se repo download karo aur unzip kar lo.
2. Chrome mein `chrome://extensions/` kholo.
3. Top-right se **Developer mode** on karo.
4. **Load unpacked** dabao aur unzip kiya hua folder select karo.
5. Extension pin kar lo taake asaani se mil jaye.

</details>

## Usage

1. Open [WhatsApp Web](https://web.whatsapp.com) and select the chat you want to message.
2. Click the **WhatsApp Blaster** icon in the toolbar.
3. Pick a mode and press **Send Messages**.

### 📋 Line by Line

Type or paste your text with **one message per line**. Each line is sent as a
separate message, top to bottom.

```text
Assalam-o-Alaikum!
Your order has been confirmed.
It will be delivered tomorrow, InshaAllah.
```

### 🔁 Repeat

Type a single message, choose how many times to send it (**1–100**), and send.

### 🎨 Theme

Use the **Theme** toggle in the popup header to switch the liquid-glass look
on or off. Your preference is saved for next time.

## Privacy & Permissions

WhatsApp Blaster collects **nothing**. There is no analytics, no network
request, and no storage of your messages — the only thing saved locally is
your theme preference.

| Permission | Why it is needed |
|---|---|
| `activeTab` | Lets the extension act on the WhatsApp Web tab you are currently viewing, only when you click its icon. |
| `scripting` | Injects the small sender function that types your lines into the open chat and clicks send. |

## Project Structure

```text
WhatsApp-Blaster/
├── manifest.json     # Extension manifest (Manifest V3)
├── popup.html        # Popup markup — two mode tabs
├── popup.css         # Liquid-glass theme
├── popup.js          # Popup logic + injected sender
├── icon.png          # Extension icon (512 × 512)
├── CHANGELOG.md      # Release history
├── CONTRIBUTING.md   # How to contribute
└── LICENSE           # MIT license
```

## Responsible Use

This tool is built for legitimate, consented messaging — reminders,
announcements to your own groups, testing, and similar everyday use.

- Only message people who expect to hear from you.
- Do **not** use it to harass, threaten, or spam anyone.
- Automated sending can violate WhatsApp's Terms of Service and may get your
  number restricted or banned. Use it at your own risk.

> WhatsApp Blaster is an independent open-source project. It is not
> affiliated with, endorsed by, or connected to WhatsApp LLC or Meta.

## Contributing

Issues and pull requests are welcome. Please read
[CONTRIBUTING.md](CONTRIBUTING.md) first — keep changes focused, test the
popup in Chrome before submitting, and never add tracking or extra
permissions without discussion.

## License

Released under the [MIT License](LICENSE) — free to use, modify, and share
with attribution.

## Author

<div align="center">

**Built by [Saeed](https://github.com/saeed-io)** — Owner & Admin of **TSun Studio**

[![GitHub](https://img.shields.io/badge/GitHub-saeed--io-075E54?style=for-the-badge&logo=github&logoColor=white)](https://github.com/saeed-io)
[![Website](https://img.shields.io/badge/Website-tsunstudio.me-128C7E?style=for-the-badge&logo=googlechrome&logoColor=white)](https://tsunstudio.me)

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:25D366,55:128C7E,100:075E54&height=110&section=footer" alt="" width="100%" />

</div>
