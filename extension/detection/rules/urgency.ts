const URGENCY_PATTERNS = [
  "only",
  "limited",
  "selling fast",
  "almost gone",
  "last chance",
  "offer ends",
  "expires",
  "hurry",
  "low stock",
  "few left",
  "only 1 left",
  "only 2 left"
]

export function detectUrgency() {
  const text = document.body.innerText.toLowerCase()

  const findings: string[] = []

  for (const pattern of URGENCY_PATTERNS) {
    if (text.includes(pattern)) {
      findings.push(pattern)
    }
  }

  return {
    detected: findings.length > 0,
    findings
  }
}