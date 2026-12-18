export type UpdateStatus = "none" | "soft" | "force";

// "2.26.1218" -> [2, 26, 1218]; null when any segment is not a plain number.
function parse(version: string): number[] | null {
  const parts = version.trim().split(".");
  if (parts.some((p) => !/^\d+$/.test(p))) return null;
  return parts.map(Number);
}

/** Negative when a < b, 0 when equal, positive when a > b. NaN if either is invalid. */
export function compareVersions(a: string, b: string): number {
  const pa = parse(a);
  const pb = parse(b);
  if (!pa || !pb) return NaN;
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const d = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (d !== 0) return d < 0 ? -1 : 1;
  }
  return 0;
}

/**
 * Empty or malformed `min` / `latest` are ignored (no force / no nag).
 */
export function getUpdateStatus(
  current: string,
  cfg: { latest: string; min: string },
): UpdateStatus {
  if (cfg.min && compareVersions(current, cfg.min) < 0) return "force";
  if (cfg.latest && compareVersions(current, cfg.latest) < 0) return "soft";
  return "none";
}
