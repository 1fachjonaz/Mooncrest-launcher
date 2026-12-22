import { isTauri } from "@tauri-apps/api/core";
import { openUrl } from "@tauri-apps/plugin-opener";

/** False when the UI runs in a normal browser during development. */
export const isDesktop = isTauri();

/** Opens a link in the default browser. Rejects if that is not possible. */
export async function openExternal(url: string): Promise<void> {
  if (isDesktop) await openUrl(url);
  else window.open(url, "_blank", "noreferrer");
}
