import type { PlasmoCSConfig } from "plasmo"
import { scanWebsite } from "../detection/engine"

export const config: PlasmoCSConfig = {
  matches: ["<all_urls>"]
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "SCAN_PAGE") {
    const result = scanWebsite()

    console.log("🌙 DarkLens Scan Result:", result)

    sendResponse(result)
  }

  return true
})