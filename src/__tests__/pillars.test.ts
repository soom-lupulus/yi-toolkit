import { describe, it, expect } from "vitest";
import { EarthBranch, SixtyCycle } from "tyme4ts";
import {
  getHiddenStems,
  getHiddenStemsByName,
  getNaYin,
  getNaYinByName,
  getKongWang,
  getKongWangByName,
} from "../bazi/pillars";

describe("getHiddenStems", () => {
  it("should return hidden stems for 寅 (3 stems)", () => {
    const branch = EarthBranch.fromName("寅");
    const result = getHiddenStems(branch);
    expect(result).toEqual([
      { stem: "甲", type: "main" },
      { stem: "丙", type: "middle" },
      { stem: "戊", type: "residual" },
    ]);
  });

  it("should return hidden stems for 子 (1 stem)", () => {
    const branch = EarthBranch.fromName("子");
    const result = getHiddenStems(branch);
    expect(result).toEqual([{ stem: "癸", type: "main" }]);
  });

  it("should return hidden stems for 戌 (3 stems)", () => {
    const branch = EarthBranch.fromName("戌");
    const result = getHiddenStems(branch);
    expect(result).toEqual([
      { stem: "戊", type: "main" },
      { stem: "辛", type: "middle" },
      { stem: "丁", type: "residual" },
    ]);
  });
});

describe("getHiddenStemsByName", () => {
  it("should return hidden stems for 未", () => {
    const result = getHiddenStemsByName("未");
    expect(result.length).toBeGreaterThan(0);
    expect(result[0].type).toBe("main");
  });

  it("should return hidden stems for 酉", () => {
    const result = getHiddenStemsByName("酉");
    expect(result).toEqual([{ stem: "辛", type: "main" }]);
  });

  it("should return hidden stems for 亥", () => {
    const result = getHiddenStemsByName("亥");
    expect(result.length).toBe(2);
  });
});

describe("getNaYin", () => {
  it("should return correct nayin for 甲子", () => {
    const pillar = SixtyCycle.fromName("甲子");
    const result = getNaYin(pillar);
    expect(result).toBe("海中金");
  });

  it("should return correct nayin for 丙寅", () => {
    const pillar = SixtyCycle.fromName("丙寅");
    const result = getNaYin(pillar);
    expect(result).toBe("炉中火");
  });
});

describe("getNaYinByName", () => {
  it("should return correct nayin for 甲子", () => {
    expect(getNaYinByName("甲子")).toBe("海中金");
  });

  it("should return correct nayin for 乙丑", () => {
    expect(getNaYinByName("乙丑")).toBe("海中金");
  });

  it("should return correct nayin for 壬戌", () => {
    expect(getNaYinByName("壬戌")).toBe("大海水");
  });

  it("should return correct nayin for 癸亥", () => {
    expect(getNaYinByName("癸亥")).toBe("大海水");
  });
});

describe("getKongWang", () => {
  it("should return correct kongwang for 甲子", () => {
    const pillar = SixtyCycle.fromName("甲子");
    const result = getKongWang(pillar);
    expect(result).toEqual(["戌", "亥"]);
  });

  it("should return correct kongwang for 甲戌", () => {
    const pillar = SixtyCycle.fromName("甲戌");
    const result = getKongWang(pillar);
    expect(result).toEqual(["申", "酉"]);
  });
});

describe("getKongWangByName", () => {
  it("should return correct kongwang for 甲子", () => {
    expect(getKongWangByName("甲子")).toEqual(["戌", "亥"]);
  });

  it("should return correct kongwang for 壬戌", () => {
    expect(getKongWangByName("壬戌")).toEqual(["子", "丑"]);
  });

  it("should return correct kongwang for 癸酉", () => {
    expect(getKongWangByName("癸酉")).toEqual(["戌", "亥"]);
  });
});
