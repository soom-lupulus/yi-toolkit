import { describe, it, expect } from "vitest";
import { shiChenIndexToName, shiChenIndexToTimeRange } from "../paipan";

describe("shiChenIndexToName", () => {
  const expectedNames = [
    "子时", "丑时", "寅时", "卯时", "辰时", "巳时",
    "午时", "未时", "申时", "酉时", "戌时", "亥时",
  ];

  it.each(expectedNames.map((name, i) => [i, name]))(
    "should return %s for index %i",
    (index, name) => {
      expect(shiChenIndexToName(index as number)).toBe(name);
    },
  );

  it("should return 未知 for invalid index", () => {
    expect(shiChenIndexToName(12)).toBe("未知");
    expect(shiChenIndexToName(-1)).toBe("未知");
  });
});

describe("shiChenIndexToTimeRange", () => {
  const expectedRanges = [
    "23:00-01:00", "01:00-03:00", "03:00-05:00", "05:00-07:00",
    "07:00-09:00", "09:00-11:00", "11:00-13:00", "13:00-15:00",
    "15:00-17:00", "17:00-19:00", "19:00-21:00", "21:00-23:00",
  ];

  it.each(expectedRanges.map((range, i) => [i, range]))(
    "should return %s for index %i",
    (index, range) => {
      expect(shiChenIndexToTimeRange(index as number)).toBe(range);
    },
  );

  it("should return 未知 for invalid index", () => {
    expect(shiChenIndexToTimeRange(12)).toBe("未知");
    expect(shiChenIndexToTimeRange(-1)).toBe("未知");
  });
});
