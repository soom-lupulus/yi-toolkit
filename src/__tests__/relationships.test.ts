import { describe, it, expect } from "vitest";
import { HeavenStem, EarthBranch, SixtyCycle } from "tyme4ts";
import {
  getTenStar,
  getTenStarByName,
  getTerrain,
  getPillarTerrain,
  getTerrainByName,
  getSelfSitting,
  getSelfSittingByName,
} from "../bazi/relationships";

describe("getTenStar", () => {
  it("should return 正官 for 辛 vs 甲", () => {
    const dayMaster = HeavenStem.fromName("甲");
    const target = HeavenStem.fromName("辛");
    expect(getTenStar(dayMaster, target)).toBe("正官");
  });

  it("should return 比肩 for 甲 vs 甲", () => {
    const dayMaster = HeavenStem.fromName("甲");
    const target = HeavenStem.fromName("甲");
    expect(getTenStar(dayMaster, target)).toBe("比肩");
  });
});

describe("getTenStarByName", () => {
  const testCases: [string, string, string][] = [
    ["甲", "甲", "比肩"],
    ["甲", "乙", "劫财"],
    ["甲", "丙", "食神"],
    ["甲", "丁", "伤官"],
    ["甲", "戊", "偏财"],
    ["甲", "己", "正财"],
    ["甲", "庚", "七杀"],
    ["甲", "辛", "正官"],
    ["甲", "壬", "偏印"],
    ["甲", "癸", "正印"],
  ];

  it.each(testCases)("should return %s for 甲 vs %s", (dayMaster, target, expected) => {
    expect(getTenStarByName(dayMaster, target)).toBe(expected);
  });

  it("should return 正官 for 癸 vs 戊", () => {
    expect(getTenStarByName("癸", "戊")).toBe("正官");
  });

  it("should return 比肩 for 癸 vs 癸", () => {
    expect(getTenStarByName("癸", "癸")).toBe("比肩");
  });

  it("should return 七杀 for 癸 vs 己", () => {
    expect(getTenStarByName("癸", "己")).toBe("七杀");
  });
});

describe("getTerrain", () => {
  it("should return 帝旺 for 甲 in 卯", () => {
    const stem = HeavenStem.fromName("甲");
    const branch = EarthBranch.fromName("卯");
    expect(getTerrain(stem, branch)).toBe("帝旺");
  });

  it("should return 沐浴 for 甲 in 子", () => {
    const stem = HeavenStem.fromName("甲");
    const branch = EarthBranch.fromName("子");
    expect(getTerrain(stem, branch)).toBe("沐浴");
  });
});

describe("getPillarTerrain", () => {
  it("should return terrain for pillar", () => {
    const pillar = SixtyCycle.fromName("甲寅");
    expect(getPillarTerrain(pillar)).toBe("临官");
  });
});

describe("getTerrainByName", () => {
  it("should return 长生 for 癸 in 戌", () => {
    expect(getTerrainByName("癸", "戌")).toBe("衰");
  });

  it("should return 帝旺 for 甲 in 卯", () => {
    expect(getTerrainByName("甲", "卯")).toBe("帝旺");
  });

  it("should return 沐浴 for 甲 in 子", () => {
    expect(getTerrainByName("甲", "子")).toBe("沐浴");
  });

  it("should return 临官 for 甲 in 寅", () => {
    expect(getTerrainByName("甲", "寅")).toBe("临官");
  });
});

describe("getSelfSitting", () => {
  it("should return correct self sitting for 甲 in 寅", () => {
    const stem = HeavenStem.fromName("甲");
    const branch = EarthBranch.fromName("寅");
    const result = getSelfSitting(stem, branch);
    expect(result).toEqual({
      main: "比肩",
      middle: "食神",
      residual: "偏财",
    });
  });

  it("should return correct self sitting for 甲 in 子", () => {
    const stem = HeavenStem.fromName("甲");
    const branch = EarthBranch.fromName("子");
    const result = getSelfSitting(stem, branch);
    expect(result).toEqual({
      main: "正印",
      middle: null,
      residual: null,
    });
  });
});

describe("getSelfSittingByName", () => {
  it("should return correct self sitting for 癸 in 酉", () => {
    const result = getSelfSittingByName("癸", "酉");
    expect(result).toEqual({
      main: "偏印",
      middle: null,
      residual: null,
    });
  });

  it("should return correct self sitting for 甲 in 寅", () => {
    const result = getSelfSittingByName("甲", "寅");
    expect(result).toEqual({
      main: "比肩",
      middle: "食神",
      residual: "偏财",
    });
  });
});
