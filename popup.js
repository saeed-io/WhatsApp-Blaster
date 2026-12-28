"use strict";

/**
 * WhatsApp Blaster — popup logic.
 *
 * Two modes:
 *   1. Line by line — each line of the textarea is sent as its own message.
 *   2. Repeat — one message is sent a chosen number of times (capped).
 *
 * Sending happens by injecting `sendMessagesInPage` into the active
 * WhatsApp Web tab via chrome.scripting (activeTab permission).
 */

const MAX_REPEAT_COUNT = 100;
const WHATSAPP_WEB_ORIGIN = "https://web.whatsapp.com";

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initTabs();

  document.getElementById("sendBtn1").addEventListener("click", () => {
    const text = document.getElementById("msgBox").value.trim();
    if (!text) {
      alert("Please type a message first.");
      return;
    }
    void dispatchMessages(text);
  });

  document.getElementById("sendBtn2").addEventListener("click", () => {
    const text = document.getElementById("msgBox2").value.trim();
    const count = Number.parseInt(document.getElementById("msgCount").value, 10);

    if (!text) {
      alert("Please type a message first.");
      return;
    }
    if (!Number.isInteger(count) || count < 1 || count > MAX_REPEAT_COUNT) {
      alert(`Please enter a repeat count between 1 and ${MAX_REPEAT_COUNT}.`);
      return;
    }
    void dispatchMessages(Array(count).fill(text).join("\n"));
  });
});

/** Restore the saved theme and wire up the toggle. */
function initTheme() {
  const toggle = document.getElementById("themeToggle");
  const saved = localStorage.getItem("liquid-theme") || "on";

  document.body.classList.toggle("liquid-glass-mode", saved === "on");
  toggle.checked = saved === "on";

  toggle.addEventListener("change", () => {
    document.body.classList.toggle("liquid-glass-mode", toggle.checked);
    localStorage.setItem("liquid-theme", toggle.checked ? "on" : "off");
  });
}

/** Single tab-switching implementation for both mode tabs. */
function initTabs() {
  const tabs = [
    { button: document.getElementById("tab1Btn"), panel: document.getElementById("tab1") },
    { button: document.getElementById("tab2Btn"), panel: document.getElementById("tab2") },
  ];

  for (const { button, panel } of tabs) {
    button.addEventListener("click", () => {
      for (const entry of tabs) {
        const isActive = entry.panel === panel;
        entry.button.classList.toggle("active", isActive);
        entry.button.setAttribute("aria-selected", String(isActive));
        entry.panel.classList.toggle("active", isActive);
        entry.panel.toggleAttribute("hidden", !isActive);
      }
    });
  }
}

/** Inject the sender into the active tab, after checking it is WhatsApp Web. */
async function dispatchMessages(text) {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  if (!tab?.id || !tab.url?.startsWith(WHATSAPP_WEB_ORIGIN)) {
    alert("Please open WhatsApp Web (web.whatsapp.com) and select a chat first.");
    return;
  }

  try {
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: sendMessagesInPage,
      args: [text],
    });
  } catch (error) {
    console.error("WhatsApp Blaster: failed to inject sender script.", error);
    alert("Could not start sending. Reload WhatsApp Web and try again.");
  }
}

/**
 * Runs inside the WhatsApp Web page (injected, so it must be
 * self-contained). Types each line into the open chat and clicks send.
 */
function sendMessagesInPage(scriptText) {
  const lines = scriptText
    .split(/[\n\t]+/)
    .map((line) => line.trim())
    .filter(Boolean);

  const main = document.querySelector("#main");
  const textarea = main?.querySelector('div[contenteditable="true"]');

  if (!textarea) {
    alert("Please open a WhatsApp chat first.");
    return;
  }

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  void (async () => {
    for (const [index, line] of lines.entries()) {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(textarea);
      range.collapse(false);
      selection.removeAllRanges();
      selection.addRange(range);

      document.execCommand("insertText", false, line);
      textarea.dispatchEvent(new InputEvent("input", { bubbles: true }));

      await wait(200);

      const sendButton =
        main.querySelector('[data-testid="send"]') ||
        main.querySelector('[data-icon="send"]');
      sendButton?.click();

      if (index < lines.length - 1) await wait(250);
    }
  })();
}
