import { type EightChar } from "tyme4ts";
import type { BaziExtendedInfo } from "../types";
import { getBaziHiddenStems, getBaziNaYin, getBaziKongWang } from "./pillars";
import { getBaziTenStars, getBaziTerrain, getBaziSelfSitting } from "./relationships";
import { getBaziShenSha } from "./shensha";
import { getLifePalace, getBodyPalace, getFetalOrigin, getFetalBreath } from "./life-palace";

// 藏干
export { getHiddenStems, getHiddenStemsByName, getBaziHiddenStems } from "./pillars";
// 纳音
export { getNaYin, getNaYinByName, getBaziNaYin } from "./pillars";
// 空亡 / 旬空
export { getKongWang, getKongWangByName, getBaziKongWang } from "./pillars";
// 十神 / 主星
export { getTenStar, getTenStarByName, getBaziTenStars } from "./relationships";
// 星运 / 十二长生
export { getTerrain, getPillarTerrain, getTerrainByName, getBaziTerrain } from "./relationships";
// 自坐
export { getSelfSitting, getSelfSittingByName, getBaziSelfSitting } from "./relationships";
// 神煞
export { getDayGods, getDayGodsByName, getBaziShenSha } from "./shensha";
// 起运 / 交运
export { calculateQiYunDetail, calculateDaYun, calculateFortuneTimeline, formatQiYun } from "./fortune";
// 命宫 / 身宫 / 胎元 / 胎息
export { getLifePalace, getBodyPalace, getFetalOrigin, getFetalBreath } from "./life-palace";

/**
 * 从八字对象一次性计算全部扩展信息。
 *
 * 聚合调用 getBaziTenStars / getBaziHiddenStems / getBaziNaYin /
 * getBaziKongWang / getBaziTerrain / getBaziSelfSitting / getBaziShenSha /
 * getLifePalace / getBodyPalace / getFetalOrigin / getFetalBreath，
 * 返回一个包含所有扩展字段的 BaziExtendedInfo 对象。
 *
 * @example
 * ```typescript
 * import { calculatePaipan } from "@yyh/yi-toolkit";
 *
 * const result = calculatePaipan({
 *   birthDate: new Date(1990, 5, 15),
 *   birthTime: "14:30",
 *   isLunarCalendar: false,
 *   gender: "male",
 * });
 *
 * // result.baZi.extended 包含全部扩展信息
 * const ext = result.baZi.extended!;
 * console.log(ext.tenGods);      // { year: "劫财", month: "伤官", day: "日主", hour: "偏财" }
 * console.log(ext.naYin);        // { year: "路旁土", month: "杨柳木", day: "钗钏金", hour: "沙中金" }
 * console.log(ext.kongWang);     // { year: ["戌", "亥"], month: ["申", "酉"], ... }
 * console.log(ext.terrain);      // { year: "沐浴", month: "胎", day: "沐浴", hour: "养" }
 * console.log(ext.selfSitting);  // { main: "伤官", middle: "正财", residual: null }
 * console.log(ext.shenSha);      // ["月德合", "天恩", "五富", ...]
 * console.log(ext.lifePalace);   // "庚辰"
 * console.log(ext.bodyPalace);   // "戊寅"
 * console.log(ext.fetalOrigin);  // "癸酉"
 * console.log(ext.fetalBreath);  // "丙寅"
 * ```
 */
export function computeBaziExtendedInfo(eightChar: EightChar): BaziExtendedInfo {
  return {
    tenGods: getBaziTenStars(eightChar),
    hiddenStems: getBaziHiddenStems(eightChar),
    naYin: getBaziNaYin(eightChar),
    kongWang: getBaziKongWang(eightChar),
    terrain: getBaziTerrain(eightChar),
    selfSitting: getBaziSelfSitting(eightChar),
    shenSha: getBaziShenSha(eightChar),
    lifePalace: getLifePalace(eightChar),
    bodyPalace: getBodyPalace(eightChar),
    fetalOrigin: getFetalOrigin(eightChar),
    fetalBreath: getFetalBreath(eightChar),
  };
}
