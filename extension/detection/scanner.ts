export function getButtons(): HTMLButtonElement[] {
  return Array.from(document.querySelectorAll("button"))
}

export function getInputs(): HTMLInputElement[] {
  return Array.from(document.querySelectorAll("input"))
}

export function getDialogs(): HTMLElement[] {
  return Array.from(
    document.querySelectorAll(
      '[role="dialog"], dialog, [aria-modal="true"]'
    )
  )
}