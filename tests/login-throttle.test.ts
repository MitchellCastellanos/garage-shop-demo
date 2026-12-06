import { describe, expect, it } from "vitest";
import {
  isLoginBlocked,
  recordLoginFailure,
  resetLoginFailures,
  LOGIN_MAX_FAILURES,
  LOGIN_WINDOW_MS,
} from "@/lib/login-throttle";

describe("login throttle", () => {
  it("blocks after the maximum failures and recovers after the window", () => {
    const key = "203.0.113.7|owner@example.com";
    const t0 = 1_000_000;
    resetLoginFailures(key);
    for (let i = 0; i < LOGIN_MAX_FAILURES; i++) {
      expect(isLoginBlocked(key, t0 + i)).toBe(false);
      recordLoginFailure(key, t0 + i);
    }
    expect(isLoginBlocked(key, t0 + 10)).toBe(true);
    expect(isLoginBlocked(key, t0 + LOGIN_WINDOW_MS + 10)).toBe(false);
  });

  it("is tracked per key and cleared on success", () => {
    recordLoginFailure("a", 1);
    expect(isLoginBlocked("b", 2)).toBe(false);
    resetLoginFailures("a");
    expect(isLoginBlocked("a", 3)).toBe(false);
  });
});
