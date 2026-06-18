import {
  EarthBranch,
  SixtyCycle,
  type EightChar,
  HideHeavenStemType,
} from "tyme4ts";
import type { BaziPillars, HiddenStemInfo } from "../types";

function hideHeavenStemTypeToString(type: HideHeavenStemType): HiddenStemInfo["type"] {
  switch (type) {
    case HideHeavenStemType.MAIN:
      return "main";
    case HideHeavenStemType.MIDDLE:
      return "middle";
    case HideHeavenStemType.RESIDUAL:
      return "residual";
  }
}

/**
 * 获取一个地支所藏的全部天干（藏干）。
 * 每个地支藏 1~3 个天干，分别为主气、中气、余气。
 *
 * @example
 * ```typescript
 * import { getHiddenStemsByName } from "@yyh/yi-toolkit";
 *
 * getHiddenStemsByName("寅");
 * // [{ stem: "甲", type: "main" }, { stem: "丙", type: "middle" }, { stem: "戊", type: "residual" }]
 *
 * getHiddenStemsByName("子");
 * // [{ stem: "癸", type: "main" }]
 * ```
 */
export function getHiddenStems(branch: EarthBranch): HiddenStemInfo[] {
  return branch.getHideHeavenStems().map((hs) => ({
    stem: hs.getHeavenStem().getName(),
    type: hideHeavenStemTypeToString(hs.getType()),
  }));
}

/**
 * 根据地支名称（中文字符串）获取藏干。
 *
 * @example
 * ```typescript
 * import { getHiddenStemsByName } from "@yyh/yi-toolkit";
 *
 * getHiddenStemsByName("寅");
 * // [{ stem: "甲", type: "main" }, { stem: "丙", type: "middle" }, { stem: "戊", type: "residual" }]
 *
 * getHiddenStemsByName("卯");
 * // [{ stem: "乙", type: "main" }]
 * ```
 */
export function getHiddenStemsByName(branchName: string): HiddenStemInfo[] {
  return getHiddenStems(EarthBranch.fromName(branchName));
}

/**
 * 获取八字四柱全部地支的藏干。
 *
 * @example
 * ```typescript
 * import { calculatePaipan, getBaziHiddenStems } from "@yyh/yi-toolkit";
 *
 * const result = calculatePaipan({
 *   birthDate: new Date(1990, 5, 15),
 *   birthTime: "14:30",
 *   isLunarCalendar: false,
 *   gender: "male",
 * });
 * // 需要通过 EightChar 对象调用，此处仅展示返回结构
 * // { year: [...], month: [...], day: [...], hour: [...] }
 * ```
 */
export function getBaziHiddenStems(eightChar: EightChar): BaziPillars<HiddenStemInfo[]> {
  return {
    year: getHiddenStems(eightChar.getYear().getEarthBranch()),
    month: getHiddenStems(eightChar.getMonth().getEarthBranch()),
    day: getHiddenStems(eightChar.getDay().getEarthBranch()),
    hour: getHiddenStems(eightChar.getHour().getEarthBranch()),
  };
}

/**
 * 获取一个干支（六十甲子）的纳音名称。
 * 纳音是六十甲子与五行的音律对应，每两组干支共享一个纳音。
 *
 * @example
 * ```typescript
 * import { getNaYinByName } from "@yyh/yi-toolkit";
 *
 * getNaYinByName("甲子"); // "海中金"
 * getNaYinByName("乙丑"); // "海中金"
 * getNaYinByName("丙寅"); // "炉中火"
 * ```
 */
export function getNaYin(pillar: SixtyCycle): string {
  return pillar.getSound().getName();
}

/**
 * 根据干支名称（中文字符串）获取纳音名称。
 *
 * @example
 * ```typescript
 * import { getNaYinByName } from "@yyh/yi-toolkit";
 *
 * getNaYinByName("甲子"); // "海中金"
 * getNaYinByName("丙寅"); // "炉中火"
 * ```
 */
export function getNaYinByName(pillarName: string): string {
  return getNaYin(SixtyCycle.fromName(pillarName));
}

/**
 * 获取八字四柱的纳音。
 *
 * @example
 * ```typescript
 * import { getNaYinByName } from "@yyh/yi-toolkit";
 *
 * // 返回结构示例
 * // { year: "路旁土", month: "杨柳木", day: "钗钏金", hour: "沙中金" }
 * ```
 */
export function getBaziNaYin(eightChar: EightChar): BaziPillars<string> {
  return {
    year: getNaYin(eightChar.getYear()),
    month: getNaYin(eightChar.getMonth()),
    day: getNaYin(eightChar.getDay()),
    hour: getNaYin(eightChar.getHour()),
  };
}

/**
 * 获取一个干支柱的空亡（旬空）地支。
 * 六十甲子每 10 个为一旬，每旬缺少 2 个地支，即为该旬所有干支的空亡。
 *
 * @example
 * ```typescript
 * import { getKongWangByName } from "@yyh/yi-toolkit";
 *
 * getKongWangByName("甲子"); // ["戌", "亥"]
 * getKongWangByName("甲戌"); // ["申", "酉"]
 * ```
 */
export function getKongWang(pillar: SixtyCycle): string[] {
  return pillar.getExtraEarthBranches().map((b) => b.getName());
}

/**
 * 根据干支名称获取空亡地支。
 *
 * @example
 * ```typescript
 * import { getKongWangByName } from "@yyh/yi-toolkit";
 *
 * getKongWangByName("甲子"); // ["戌", "亥"]
 * getKongWangByName("癸酉"); // ["戌", "亥"]
 * ```
 */
export function getKongWangByName(pillarName: string): string[] {
  return getKongWang(SixtyCycle.fromName(pillarName));
}

/**
 * 获取八字四柱的空亡地支。
 *
 * @example
 * ```typescript
 * import { getKongWangByName } from "@yyh/yi-toolkit";
 *
 * // 返回结构示例
 * // { year: ["戌", "亥"], month: ["申", "酉"], day: ["寅", "卯"], hour: ["辰", "巳"] }
 * ```
 */
export function getBaziKongWang(eightChar: EightChar): BaziPillars<string[]> {
  return {
    year: getKongWang(eightChar.getYear()),
    month: getKongWang(eightChar.getMonth()),
    day: getKongWang(eightChar.getDay()),
    hour: getKongWang(eightChar.getHour()),
  };
}
