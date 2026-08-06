import { detectCookieBanner } from "./rules/cookies"
import { detectUrgency } from "./rules/urgency"

export function scanWebsite() {
  const cookies = detectCookieBanner()
  const urgency = detectUrgency()

  let riskScore = 0
  const findings: string[] = []

  // Cookie Analysis
  if (cookies.cookieBanner) {
    findings.push("Cookie banner detected")
    riskScore += 2
  }

  if (cookies.acceptButton) {
    findings.push("Accept button found")
    riskScore += 1
  }

  if (!cookies.rejectButton && cookies.cookieBanner) {
    findings.push("Reject button not found")
    riskScore += 2
  }

  // Fake Urgency
  if (urgency.detected) {
    findings.push("Fake urgency detected")
    riskScore += 2
  }

  return {
    website: location.hostname,
    title: document.title,

    ...cookies,
    urgency,

    findings,
    riskScore
  }
}