/**
 * Utility to generate and copy shareable public URLs for the application.
 */

/**
 * Gets the current shareable public URL based on the browser location.
 * @returns The full public URL (origin + pathname)
 */
export function getPublicShareUrl(): string {
  if (typeof window === 'undefined') {
    return '';
  }
  return window.location.origin + window.location.pathname;
}

/**
 * Copies the provided URL to the clipboard.
 * Falls back to a legacy method if the modern Clipboard API is unavailable.
 * @param url - The URL to copy
 * @returns Promise that resolves to true if successful, false otherwise
 */
export async function copyUrlToClipboard(url: string): Promise<boolean> {
  try {
    // Modern Clipboard API
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(url);
      return true;
    }

    // Fallback for older browsers
    const textArea = document.createElement('textarea');
    textArea.value = url;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    const successful = document.execCommand('copy');
    document.body.removeChild(textArea);
    
    return successful;
  } catch (error) {
    console.error('Failed to copy URL to clipboard:', error);
    return false;
  }
}

/**
 * Copies the current public share URL to the clipboard.
 * @returns Promise that resolves to true if successful, false otherwise
 */
export async function copyCurrentUrlToClipboard(): Promise<boolean> {
  const url = getPublicShareUrl();
  return copyUrlToClipboard(url);
}
