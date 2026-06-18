import { describe, it, expect } from "vitest";
import { SolarTime } from "tyme4ts";
import { getLifePalace, getBodyPalace, getFetalOrigin, getFetalBreath } from "../bazi/life-palace";

function getEightChar() {
  const solarTime = SolarTime.fromYmdHms(1998, 11, 22, 14, 30, 0);
  return solarTime.getLunarHour().getEightChar();
}

describe("getLifePalace", () => {
  it("should return correct lifePalace", () => {
    const eightChar = getEightChar();
    const result = getLifePalace(eightChar);
    expect(result).toBe("癸亥");
  });
});

describe("getBodyPalace", () => {
  it("should return correct bodyPalace", () => {
    const eightChar = getEightChar();
    const result = getBodyPalace(eightChar);
    expect(result).toBe("己未");
  });
});

describe("getFetalOrigin", () => {
  it("should return correct fetalOrigin", () => {
    const eightChar = getEightChar();
    const result = getFetalOrigin(eightChar);
    expect(result).toBe("甲寅");
  });
});

describe("getFetalBreath", () => {
  it("should return correct fetalBreath", () => {
    const eightChar = getEightChar();
    const result = getFetalBreath(eightChar);
    expect(result).toBe("戊辰");
  });
});
