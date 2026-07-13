import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Only http(s) URLs are allowed in user-supplied bio blocks (links,
 * images, video embeds) — blocks javascript:/data:/vbscript: schemes
 * that a malicious account owner could use to attack their own bio's
 * visitors. */
export function isSafeUrl(value: string): boolean {
  try {
    const url = new URL(value)
    return url.protocol === "http:" || url.protocol === "https:"
  } catch {
    return false
  }
}
