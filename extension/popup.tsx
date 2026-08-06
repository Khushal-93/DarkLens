import { useState } from "react"
import type { ScanResult } from "./shared/types"

function IndexPopup() {
  const [result, setResult] = useState<ScanResult | null>(null)

  const scanWebsite = async () => {
    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true
    })

    if (!tab?.id) return

    chrome.tabs.sendMessage(
      tab.id,
      { type: "SCAN_PAGE" },
      (response) => {
        if (chrome.runtime.lastError) {
          console.error(chrome.runtime.lastError)
          return
        }

        setResult(response)
      }
    )
  }

  return (
    <div
      style={{
        width: 350,
        padding: 20,
        fontFamily: "Arial"
      }}
    >
      <h1>🌙 DarkLens</h1>

      <button onClick={scanWebsite}>
        Scan Website
      </button>

      {result && (
        <>
          <hr />

          <p><b>Website:</b> {result.website}</p>

          <p>
            Cookie Banner: {result.cookieBanner ? "✅" : "❌"}
          </p>

          <p>
            Accept Button: {result.acceptButton ? "✅" : "❌"}
          </p>

          <p>
            Reject Button: {result.rejectButton ? "✅" : "❌"}
          </p>

          <p>
            Fake Urgency: {result.urgency?.detected ? "⚠️ Yes" : "✅ No"}
          </p>

          {result.urgency?.detected && (
            <>
              <h4>Matched Patterns</h4>

              {result.urgency.findings.map((item: string) => (
                <p key={item}>• {item}</p>
              ))}
            </>
          )}

          <hr />

          <h3>Risk Score: {result.riskScore}/10</h3>

          <h4>Findings</h4>

          {result.findings?.map((item: string) => (
            <p key={item}>• {item}</p>
          ))}
        </>
      )}
    </div>
  )
}

export default IndexPopup