/**
 * Google Drive asset helpers.
 * Assets live in Google Drive; the DB stores only the file ID.
 * IMPORTANT: every file/folder must be shared "Anyone with the link"
 * or visitors will see broken images. Drive is storage, not a CDN —
 * verify each asset actually displays on the storefront.
 */
export function isPlaceholderDriveId(id?: string | null): boolean {
  return !id || id.startsWith("REPLACE_");
}

/** Display URL for an image file ID (thumbnail endpoint, width in px). */
export function driveImageUrl(fileId: string, width = 1600): string {
  return `https://drive.google.com/thumbnail?id=${encodeURIComponent(fileId)}&sz=w${width}`;
}

/** Direct googleusercontent URL (alternative image source). */
export function driveDirectImageUrl(fileId: string, width = 1600): string {
  return `https://lh3.googleusercontent.com/d/${encodeURIComponent(fileId)}=w${width}`;
}

/** Embeddable preview URL for a video file ID (use in an <iframe>). */
export function driveVideoEmbedUrl(fileId: string): string {
  return `https://drive.google.com/file/d/${encodeURIComponent(fileId)}/preview`;
}

/** Extract a file ID from a pasted Drive share link, or return the input. */
export function extractDriveFileId(input: string): string {
  const m = input.match(/\/d\/([a-zA-Z0-9_-]+)/) || input.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  return m ? m[1] : input.trim();
}
