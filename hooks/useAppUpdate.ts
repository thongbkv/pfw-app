import * as Application from "expo-application";
import { useCallback, useEffect, useRef, useState } from "react";
import { AppState, Linking, Platform } from "react-native";
import { getConfig, refreshRemoteConfig } from "@/lib/appUpdate/remote";
import { platformKey } from "@/lib/appUpdate/config";
import { getUpdateStatus, UpdateStatus } from "@/lib/appUpdate/version";

export const RECHECK_AFTER_MS = 8 * 60 * 60 * 1000;

export function useAppUpdate() {
  const [status, setStatus] = useState<UpdateStatus>("none");
  const lastCheckedAt = useRef(0);
  const current = Application.nativeApplicationVersion;
  const statusRef = useRef<UpdateStatus>("none");

  const check = useCallback(async () => {
    if (Platform.OS === "web" || !current) return;
    lastCheckedAt.current = Date.now();
    await refreshRemoteConfig();
    const next = getUpdateStatus(current, {
      latest: getConfig(platformKey("latest_version")),
      min: getConfig(platformKey("min_version")),
    });
    statusRef.current = next;
    setStatus(next);
  }, [current]);

  useEffect(() => {
    check();
    const sub = AppState.addEventListener("change", (state) => {
      if (state !== "active") return;
      const stale = Date.now() - lastCheckedAt.current > RECHECK_AFTER_MS;
      if (stale || statusRef.current === "force") check();
    });
    return () => sub.remove();
  }, [check]);

  const dismiss = useCallback(() => {
    if (statusRef.current === "soft") {
      statusRef.current = "none";
      setStatus("none");
    }
  }, []);

  const openStore = useCallback(() => {
    Linking.openURL(getConfig(platformKey("store_url"))).catch(() => {});
  }, []);

  return {
    status,
    message: getConfig("update_message"),
    openStore,
    dismiss,
  };
}
