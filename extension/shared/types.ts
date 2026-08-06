export interface UrgencyResult {
  detected: boolean
  findings: string[]
}

export interface ScanResult {
  website: string
  title: string

  cookieBanner: boolean
  acceptButton: boolean
  rejectButton: boolean

  urgency: UrgencyResult

  findings: string[]

  riskScore: number
}