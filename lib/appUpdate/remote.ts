import {
  fetchAndActivate,
  getRemoteConfig,
  getValue,
  setConfigSettings,
} from "@react-native-firebase/remote-config";
import { ConfigKey, pickValue } from "./config";

const FETCH_TIMEOUT_MS = 5000;

/** Fetches and activates Remote Config. Never throws: failures keep cached values. */
export async function refreshRemoteConfig(): Promise<void> {
  try {
    const rc = getRemoteConfig();
    await setConfigSettings(rc, {
      minimumFetchIntervalMillis: __DEV__ ? 0 : 15 * 60 * 1000,
    });
    await Promise.race([
      fetchAndActivate(rc),
      new Promise((resolve) => setTimeout(resolve, FETCH_TIMEOUT_MS)),
    ]);
  } catch (e) {
    // offline or throttled: fall through to cached / default values
    if (__DEV__) console.warn("[AppUpdate] fetch failed", e);
  }
}

export function getConfig(key: ConfigKey): string {
  try {
    return pickValue(key, getValue(getRemoteConfig(), key).asString());
  } catch (e) {
    if (__DEV__) console.warn("[AppUpdate] getValue failed", key, e);
    return pickValue(key, undefined);
  }
}
