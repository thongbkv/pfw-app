import { Platform } from "react-native";

export const DEFAULTS = {
  ios_latest_version: "",
  android_latest_version: "",
  ios_min_version: "",
  android_min_version: "",
  ios_store_url: "itms-apps://itunes.apple.com/app/id6740810393",
  android_store_url: "market://details?id=com.phongtot.forwork",
  update_message:
    "Cập nhật ứng dụng để trải nghiệm những cải tiến mới nhất và sử dụng ổn định hơn.",
} as const;

export type ConfigKey = keyof typeof DEFAULTS;

/** Empty / whitespace / undeclared remote values fall back to DEFAULTS. */
export function pickValue(key: ConfigKey, remote: string | undefined): string {
  return remote?.trim() || DEFAULTS[key];
}

export function platformKey(
  suffix: "latest_version" | "min_version" | "store_url",
): ConfigKey {
  return `${Platform.OS === "ios" ? "ios" : "android"}_${suffix}` as ConfigKey;
}
