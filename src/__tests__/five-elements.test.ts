import { describe, it, expect } from "vitest";
import { computeFiveElementsCount } from "../five-elements";

describe("computeFiveElementsCount", () => {
  it("should count five elements for 1998-11-22 14:30", () => {
    const result = computeFiveElementsCount({
      year: "戊寅",
      month: "癸亥",
      day: "癸酉",
      hour: "己未",
    });
    expect(result).toEqual({
      wood: 1,
      fire: 0,
      earth: 3,
      metal: 1,
      water: 3,
    });
  });

  it("should count five elements for 甲子 丙寅 戊辰 庚申", () => {
    const result = computeFiveElementsCount({
      year: "甲子",
      month: "丙寅",
      day: "戊辰",
      hour: "庚申",
    });
    expect(result).toEqual({
      wood: 2,
      fire: 1,
      earth: 2,
      metal: 2,
      water: 1,
    });
  });

  it("should count all wood for 甲寅 乙卯 甲寅 乙卯", () => {
    const result = computeFiveElementsCount({
      year: "甲寅",
      month: "乙卯",
      day: "甲寅",
      hour: "乙卯",
    });
    expect(result).toEqual({
      wood: 8,
      fire: 0,
      earth: 0,
      metal: 0,
      water: 0,
    });
  });

  it("should handle empty pillars", () => {
    const result = computeFiveElementsCount({
      year: "",
      month: "",
      day: "",
      hour: "",
    });
    expect(result).toEqual({
      wood: 0,
      fire: 0,
      earth: 0,
      metal: 0,
      water: 0,
    });
  });

  it("should sum to 8 for valid pillars", () => {
    const result = computeFiveElementsCount({
      year: "戊寅",
      month: "癸亥",
      day: "癸酉",
      hour: "己未",
    });
    const total = result.wood + result.fire + result.earth + result.metal + result.water;
    expect(total).toBe(8);
  });
});
