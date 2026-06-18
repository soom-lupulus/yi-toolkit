import { describe, it, expect } from "vitest";
import { calculatePaipan, calculateBaZiSimple } from "../paipan";

const BIRTH_DATE = new Date(1998, 10, 22);
const BIRTH_TIME = "14:30";

describe("calculatePaipan", () => {
  const result = calculatePaipan({
    birthDate: BIRTH_DATE,
    birthTime: BIRTH_TIME,
    isLunarCalendar: false,
    gender: "male",
    name: "测试",
  });

  it("should return correct basicInfo", () => {
    expect(result.basicInfo.name).toBe("测试");
    expect(result.basicInfo.gender).toBe("male");
    expect(result.basicInfo.birthTime).toBe("14:30");
    expect(result.basicInfo.isLunarCalendar).toBe(false);
    expect(result.calculatedAt).toBeInstanceOf(Date);
  });

  it("should calculate correct pillars", () => {
    expect(result.baZi.pillars).toEqual({
      year: "戊寅",
      month: "癸亥",
      day: "癸酉",
      hour: "己未",
    });
  });

  it("should return correct baZiString", () => {
    expect(result.baZi.baZiString).toBe("戊寅 癸亥 癸酉 己未");
  });

  it("should calculate correct heavenlyStems", () => {
    expect(result.baZi.heavenlyStems).toEqual({
      year: "戊",
      month: "癸",
      day: "癸",
      hour: "己",
    });
  });

  it("should calculate correct earthlyBranches", () => {
    expect(result.baZi.earthlyBranches).toEqual({
      year: "寅",
      month: "亥",
      day: "酉",
      hour: "未",
    });
  });

  it("should calculate correct tenGods", () => {
    expect(result.baZi.tenGods).toEqual({
      year: "正官",
      month: "比肩",
      day: "日主",
      hour: "七杀",
    });
  });

  it("should return correct zodiac", () => {
    expect(result.baZi.zodiac).toBe("寅");
  });

  it("should return correct lifePalace", () => {
    expect(result.baZi.lifePalace).toBe("癸亥");
  });

  it("should return correct bodyPalace", () => {
    expect(result.baZi.bodyPalace).toBe("己未");
  });

  it("should have extended info", () => {
    expect(result.baZi.extended).toBeDefined();
    expect(result.baZi.extended?.tenGods).toBeDefined();
    expect(result.baZi.extended?.hiddenStems).toBeDefined();
    expect(result.baZi.extended?.naYin).toBeDefined();
  });

  it("should calculate daYun", () => {
    expect(result.daYun).toBeDefined();
    expect(result.daYun?.startAge).toBe(1);
    expect(result.daYun?.fortunes).toHaveLength(10);
    expect(result.daYun?.fortunes[0]).toEqual({
      index: 0,
      startAge: 6,
      endAge: 15,
      ganZhi: "甲子",
      startYear: 2003,
      endYear: 2012,
    });
  });

  it("should support lunar calendar", () => {
    const lunarResult = calculatePaipan({
      birthDate: BIRTH_DATE,
      birthTime: BIRTH_TIME,
      isLunarCalendar: true,
      gender: "female",
    });
    expect(lunarResult.baZi.pillars).toBeDefined();
    expect(lunarResult.basicInfo.isLunarCalendar).toBe(true);
    expect(lunarResult.basicInfo.gender).toBe("female");
  });
});

describe("calculateBaZiSimple", () => {
  it("should return baZi string", () => {
    const result = calculateBaZiSimple(BIRTH_DATE, BIRTH_TIME, false);
    expect(result).toBe("戊寅 癸亥 癸酉 己未");
  });

  it("should use default time 00:00", () => {
    const result = calculateBaZiSimple(BIRTH_DATE);
    expect(result).toMatch(/^.+ .+ .+ .+$/);
  });
});
