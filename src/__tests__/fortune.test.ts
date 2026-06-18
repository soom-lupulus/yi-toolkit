import { describe, it, expect } from "vitest";
import { SolarTime } from "tyme4ts";
import { calculateQiYunDetail, calculateDaYun, calculateFortuneTimeline, formatQiYun } from "../bazi/fortune";

function getSolarTime() {
  return SolarTime.fromYmdHms(1998, 11, 22, 14, 30, 0);
}

describe("calculateQiYunDetail", () => {
  it("should return correct qiYun detail for male", () => {
    const solarTime = getSolarTime();
    const detail = calculateQiYunDetail(solarTime, "male");
    expect(detail.startAge).toBeGreaterThan(0);
    expect(detail.direction).toMatch(/^(forward|backward)$/);
    expect(detail.startYear).toBeGreaterThan(1998);
    expect(detail).toHaveProperty("years");
    expect(detail).toHaveProperty("months");
    expect(detail).toHaveProperty("days");
    expect(detail).toHaveProperty("hours");
  });

  it("should return correct qiYun detail for female", () => {
    const solarTime = getSolarTime();
    const detail = calculateQiYunDetail(solarTime, "female");
    expect(detail.startAge).toBeGreaterThan(0);
    expect(detail.direction).toMatch(/^(forward|backward)$/);
  });
});

describe("calculateDaYun", () => {
  it("should return daYun for male", () => {
    const solarTime = getSolarTime();
    const result = calculateDaYun(solarTime, "male");
    expect(result).toBeDefined();
    expect(result?.startAge).toBe(1);
    expect(result?.fortunes).toHaveLength(10);
    expect(result?.fortunes[0]).toEqual({
      index: 0,
      startAge: 6,
      endAge: 15,
      ganZhi: "甲子",
      startYear: 2003,
      endYear: 2012,
    });
  });

  it("should return daYun for female", () => {
    const solarTime = getSolarTime();
    const result = calculateDaYun(solarTime, "female");
    expect(result).toBeDefined();
    expect(result?.fortunes).toHaveLength(10);
  });

  it("should have sequential index", () => {
    const solarTime = getSolarTime();
    const result = calculateDaYun(solarTime, "male");
    result?.fortunes.forEach((f, i) => {
      expect(f.index).toBe(i);
    });
  });

  it("should have correct age ranges", () => {
    const solarTime = getSolarTime();
    const result = calculateDaYun(solarTime, "male");
    result?.fortunes.forEach((f) => {
      expect(f.endAge).toBe(f.startAge + 9);
    });
  });
});

describe("calculateFortuneTimeline", () => {
  it("should return timeline for male", () => {
    const timeline = calculateFortuneTimeline({
      birthTime: new Date(1998, 10, 22, 14, 30),
      gender: "male",
      endYear: 2010,
    });
    expect(timeline).toBeDefined();
    expect(timeline?.startAge).toBe(1);
    expect(timeline?.direction).toMatch(/^(forward|backward)$/);
    expect(timeline?.daYun.length).toBeGreaterThan(0);
    expect(timeline?.liuNian.length).toBeGreaterThan(0);
  });

  it("should respect endYear limit", () => {
    const timeline = calculateFortuneTimeline({
      birthTime: new Date(1998, 10, 22, 14, 30),
      gender: "male",
      endYear: 2005,
    });
    expect(timeline).toBeDefined();
    timeline?.liuNian.forEach((ln) => {
      expect(ln.year).toBeLessThanOrEqual(2005);
    });
  });

  it("should include activeDaYun in liuNian", () => {
    const timeline = calculateFortuneTimeline({
      birthTime: new Date(1998, 10, 22, 14, 30),
      gender: "male",
      endYear: 2005,
    });
    timeline?.liuNian.forEach((ln) => {
      expect(ln.activeDaYun).toBeDefined();
    });
  });
});

describe("formatQiYun", () => {
  it("should format years and months", () => {
    const result = formatQiYun({
      startAge: 5.2,
      years: 5,
      months: 2,
      days: 8,
      hours: 0,
      direction: "forward",
      startYear: 1995,
    });
    expect(result).toBe("出生后5年2个月8天起运");
  });

  it("should format days and hours", () => {
    const result = formatQiYun({
      startAge: 0.5,
      years: 0,
      months: 0,
      days: 15,
      hours: 6,
      direction: "backward",
      startYear: 1990,
    });
    expect(result).toBe("出生后15天6时起运");
  });

  it("should handle zero values", () => {
    const result = formatQiYun({
      startAge: 0,
      years: 0,
      months: 0,
      days: 0,
      hours: 0,
      direction: "forward",
      startYear: 1998,
    });
    expect(result).toBe("出生后0天起运");
  });

  it("should format all components", () => {
    const result = formatQiYun({
      startAge: 3.5,
      years: 3,
      months: 6,
      days: 15,
      hours: 12,
      direction: "forward",
      startYear: 2001,
    });
    expect(result).toBe("出生后3年6个月15天12时起运");
  });
});
