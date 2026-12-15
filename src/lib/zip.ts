/**
 * Shared JSZip utility for batch downloading images as ZIP archives.
 * Replaces inline JSZip usage across multiple tool components.
 */
import JSZip from 'jszip';

export interface ZipEntry {
  name: string;
  blob: Blob;
}

/**
 * Generate a ZIP file from an array of entries and trigger a browser download.
 *
 * @param entries - Array of { name, blob } pairs to include in the ZIP
 * @param zipName - The output ZIP filename (e.g. 'images.zip')
 */
export async function downloadAsZip(entries: ZipEntry[], zipName: string): Promise<void> {
  const zip = new JSZip();
  entries.forEach((entry) => zip.file(entry.name, entry.blob));
  const z = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(z);
  const a = document.createElement('a');
  a.href = url;
  a.download = zipName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
