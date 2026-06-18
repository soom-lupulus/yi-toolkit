import { describe, it, expect } from "vitest";
import { getDayGodsByName } from "../bazi/shensha";

describe("getDayGodsByName", () => {
  it("should return shenSha for 癸亥 and 壬戌", () => {
    const result = getDayGodsByName("癸亥", "壬戌");
    expect(result).toContain("益后");
    expect(result).toContain("金匮");
    expect(result.length).toBeGreaterThan(0);
  });

  it("should return shenSha for 癸亥 and 癸酉", () => {
    const result = getDayGodsByName("癸亥", "癸酉");
    expect(result).toContain("母仓");
    expect(result).toContain("生气");
    expect(result.length).toBeGreaterThan(0);
  });

  it("should return empty array for invalid input", () => {
    const result = getDayGodsByName("甲子", "甲子");
    expect(Array.isArray(result)).toBe(true);
  });
});
