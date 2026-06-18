import {
  HeavenStem,
  EarthBranch,
  type SixtyCycle,
  type EightChar,
  HideHeavenStemType,
} from "tyme4ts";
import type { BaziPillars, SelfSittingInfo } from "../types";

/**
 * 获取日干对目标天干的十神关系。
 * 十神描述天干之间基于阴阳五行生克的关系，是八字命理的核心概念。
 *
 * @example
 * ```typescript
 * import { getTenStarByName } from "@yyh/yi-toolkit";
 *
 * getTenStarByName("甲", "辛"); // "正官"（辛金克甲木，阴阳不同）
 * getTenStarByName("甲", "庚"); // "七杀"（庚金克甲木，阴阳相同）
 * getTenStarByName("甲", "丙"); // "食神"（甲木生丙火，阴阳相同）
 * ```
 */
export function getTenStar(dayMaster: HeavenStem, targetStem: HeavenStem): string {
  return dayMaster.getTenStar(targetStem).getName();
}

/**
 * 根据天干名称（中文字符串）获取十神关系。
 *
 * @example
 * ```typescript
 * import { getTenStarByName } from "@yyh/yi-toolkit";
 *
 * getTenStarByName("甲", "甲"); // "比肩"
 * getTenStarByName("甲", "乙"); // "劫财"
 * getTenStarByName("甲", "丙"); // "食神"
 * getTenStarByName("甲", "丁"); // "伤官"
 * getTenStarByName("甲", "戊"); // "偏财"
 * getTenStarByName("甲", "己"); // "正财"
 * getTenStarByName("甲", "庚"); // "七杀"
 * getTenStarByName("甲", "辛"); // "正官"
 * getTenStarByName("甲", "壬"); // "偏印"
 * getTenStarByName("甲", "癸"); // "正印"
 * ```
 */
export function getTenStarByName(dayMasterName: string, targetName: string): string {
  return getTenStar(
    HeavenStem.fromName(dayMasterName),
    HeavenStem.fromName(targetName),
  );
}

/**
 * 获取八字四柱每柱天干对日主的十神关系。
 * 日柱自身返回 "日主"。
 *
 * @example
 * ```typescript
 * import { getTenStarByName } from "@yyh/yi-toolkit";
 *
 * // 返回结构示例
 * // { year: "劫财", month: "伤官", day: "日主", hour: "偏财" }
 * ```
 */
export function getBaziTenStars(eightChar: EightChar): BaziPillars<string> {
  const dayMaster = eightChar.getDay().getHeavenStem();
  return {
    year: getTenStar(dayMaster, eightChar.getYear().getHeavenStem()),
    month: getTenStar(dayMaster, eightChar.getMonth().getHeavenStem()),
    day: "日主",
    hour: getTenStar(dayMaster, eightChar.getHour().getHeavenStem()),
  };
}

/**
 * 获取天干在地支位置的十二长生（星运）状态。
 * 十二长生描述天干在不同地支位置的旺衰状态。
 *
 * @example
 * ```typescript
 * import { getTerrainByName } from "@yyh/yi-toolkit";
 *
 * getTerrainByName("甲", "卯"); // "帝旺"
 * getTerrainByName("甲", "子"); // "沐浴"
 * getTerrainByName("甲", "午"); // "死"
 * ```
 */
export function getTerrain(stem: HeavenStem, branch: EarthBranch): string {
  return stem.getTerrain(branch).getName();
}

/**
 * 获取一个干支柱（天干+地支组合）的星运。
 *
 * @example
 * ```typescript
 * import { getTerrainByName } from "@yyh/yi-toolkit";
 *
 * // 甲木在卯位为帝旺
 * getTerrainByName("甲", "卯"); // "帝旺"
 * ```
 */
export function getPillarTerrain(pillar: SixtyCycle): string {
  return getTerrain(pillar.getHeavenStem(), pillar.getEarthBranch());
}

/**
 * 根据天干和地支名称获取星运状态。
 *
 * @example
 * ```typescript
 * import { getTerrainByName } from "@yyh/yi-toolkit";
 *
 * getTerrainByName("甲", "寅"); // "临官"
 * getTerrainByName("甲", "卯"); // "帝旺"
 * getTerrainByName("甲", "辰"); // "衰"
 * ```
 */
export function getTerrainByName(stemName: string, branchName: string): string {
  return getTerrain(
    HeavenStem.fromName(stemName),
    EarthBranch.fromName(branchName),
  );
}

/**
 * 获取八字四柱每柱的星运（十二长生）状态。
 *
 * @example
 * ```typescript
 * import { getTerrainByName } from "@yyh/yi-toolkit";
 *
 * // 返回结构示例
 * // { year: "沐浴", month: "胎", day: "沐浴", hour: "养" }
 * ```
 */
export function getBaziTerrain(eightChar: EightChar): BaziPillars<string> {
  return {
    year: getPillarTerrain(eightChar.getYear()),
    month: getPillarTerrain(eightChar.getMonth()),
    day: getPillarTerrain(eightChar.getDay()),
    hour: getPillarTerrain(eightChar.getHour()),
  };
}

/**
 * 获取日干在日支上的自坐信息。
 * 自坐指日干（日主）坐在日支各藏干之上的十神关系。
 *
 * @example
 * ```typescript
 * import { getSelfSittingByName } from "@yyh/yi-toolkit";
 *
 * getSelfSittingByName("甲", "寅");
 * // { main: "比肩", middle: "食神", residual: "偏财" }
 *
 * getSelfSittingByName("甲", "子");
 * // { main: "正印", middle: null, residual: null }
 * ```
 */
export function getSelfSitting(dayStem: HeavenStem, dayBranch: EarthBranch): SelfSittingInfo {
  const hiddenStems = dayBranch.getHideHeavenStems();

  const mainStem = hiddenStems.find((hs) => hs.getType() === HideHeavenStemType.MAIN);
  const middleStem = hiddenStems.find((hs) => hs.getType() === HideHeavenStemType.MIDDLE);
  const residualStem = hiddenStems.find((hs) => hs.getType() === HideHeavenStemType.RESIDUAL);

  return {
    main: mainStem ? getTenStar(dayStem, mainStem.getHeavenStem()) : "—",
    middle: middleStem ? getTenStar(dayStem, middleStem.getHeavenStem()) : null,
    residual: residualStem ? getTenStar(dayStem, residualStem.getHeavenStem()) : null,
  };
}

/**
 * 根据天干和地支名称获取自坐信息。
 *
 * @example
 * ```typescript
 * import { getSelfSittingByName } from "@yyh/yi-toolkit";
 *
 * getSelfSittingByName("甲", "寅");
 * // { main: "比肩", middle: "食神", residual: "偏财" }
 * ```
 */
export function getSelfSittingByName(dayStemName: string, dayBranchName: string): SelfSittingInfo {
  return getSelfSitting(
    HeavenStem.fromName(dayStemName),
    EarthBranch.fromName(dayBranchName),
  );
}

/**
 * 从八字对象直接获取自坐信息（自动提取日干和日支）。
 *
 * @example
 * ```typescript
 * import { getSelfSittingByName } from "@yyh/yi-toolkit";
 *
 * // 返回结构示例（假设日柱为甲寅）
 * // { main: "比肩", middle: "食神", residual: "偏财" }
 * ```
 */
export function getBaziSelfSitting(eightChar: EightChar): SelfSittingInfo {
  const dayPillar = eightChar.getDay();
  return getSelfSitting(dayPillar.getHeavenStem(), dayPillar.getEarthBranch());
}
