import { getButtons } from "../scanner"

const ACCEPT_WORDS = [
  "accept",
  "accept all",
  "allow",
  "allow all",
  "agree"
]

const REJECT_WORDS = [
  "reject",
  "decline",
  "deny",
  "only necessary"
]

export function detectCookieBanner() {
  const buttons = getButtons()

  let acceptButton = false
  let rejectButton = false

  for (const button of buttons) {
    const text = button.textContent?.toLowerCase() ?? ""

    if (ACCEPT_WORDS.some(word => text.includes(word))) {
      acceptButton = true
    }

    if (REJECT_WORDS.some(word => text.includes(word))) {
      rejectButton = true
    }
  }

  return {
    cookieBanner: acceptButton || rejectButton,
    acceptButton,
    rejectButton
  }
}