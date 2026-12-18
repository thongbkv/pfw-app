/// <reference types="jest" />
import { pickValue } from "../config";
import { compareVersions, getUpdateStatus } from "../version";

describe("compareVersions", () => {
  test("compares numerically, not as strings", () => {
    expect(compareVersions("2.9.0", "2.10.0")).toBe(-1);
    expect(compareVersions("2.26.1218", "2.27.0101")).toBe(-1);
    expect(compareVersions("2.26.0105", "2.26.1218")).toBe(-1);
    expect(compareVersions("2.27.0101", "2.26.1218")).toBe(1);
  });
  test("missing segments count as 0, any length works", () => {
    expect(compareVersions("2.26", "2.26.0")).toBe(0);
    expect(compareVersions("1.2025.2.3.4", "1.2025.2.3.5")).toBe(-1);
  });
  test("invalid input gives NaN", () => {
    expect(compareVersions("2.26.x", "2.26.1")).toBeNaN();
    expect(compareVersions("2.26.1-beta", "2.26.1")).toBeNaN();
  });
});

describe("getUpdateStatus", () => {
  const cur = "2.26.1218";
  test("force below min, soft below latest, none otherwise", () => {
    expect(getUpdateStatus(cur, { latest: "2.27.0101", min: "2.26.1300" })).toBe("force");
    expect(getUpdateStatus(cur, { latest: "2.27.0101", min: "" })).toBe("soft");
    expect(getUpdateStatus(cur, { latest: "2.26.1218", min: "" })).toBe("none");
  });
  test("empty or invalid config is ignored", () => {
    expect(getUpdateStatus(cur, { latest: "", min: "" })).toBe("none");
    expect(getUpdateStatus(cur, { latest: "abc", min: "9.x" })).toBe("none");
  });
});

describe("pickValue", () => {
  test("empty, blank and undeclared fall back to default", () => {
    expect(pickValue("ios_store_url", "")).toContain("6740810393");
    expect(pickValue("ios_store_url", "  ")).toContain("6740810393");
    expect(pickValue("ios_store_url", undefined)).toContain("6740810393");
  });
  test("remote value wins", () => {
    expect(pickValue("ios_store_url", " https://x ")).toBe("https://x");
  });
});
