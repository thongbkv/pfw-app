import { ConfigKey, pickValue } from "./config";

// Remote Config is native-only; the update prompt is disabled on web.
export async function refreshRemoteConfig(): Promise<void> {}

export function getConfig(key: ConfigKey): string {
  return pickValue(key, undefined);
}
