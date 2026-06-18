import type { FiveElementsCount } from "./types";

const STEM_ELEMENT: Record<string, keyof FiveElementsCount> = {
  "甲": "wood",
  "乙": "wood",
  "丙": "fire",
  "丁": "fire",
  "戊": "earth",
  "己": "earth",
  "庚": "metal",
  "辛": "metal",
  "壬": "water",
  "癸": "water",
};

const BRANCH_ELEMENT: Record<string, keyof FiveElementsCount> = {
  "寅": "wood",
  "卯": "wood",
  "巳": "fire",
  "午": "fire",
  "申": "metal",
  "酉": "metal",
  "亥": "water",
  "子": "water",
  "辰": "earth",
  "戌": "earth",
  "丑": "earth",
  "未": "earth",
};

/**
 * 从四柱干支计算五行计数。
 * 每个柱包含一个天干和一个地支，各自对应一个五行属性。
 *
 * @example
 * ```typescript
 * import { computeFiveElementsCount } from "@yyh/yi-toolkit";
 *
 * computeFiveElementsCount({
 *   year: "庚午",
 *   month: "壬午",
 *   day: "辛亥",
 *   hour: "乙未",
 * });
 * // { wood: 1, fire: 2, earth: 1, metal: 2, water: 2 }
 *
 * computeFiveElementsCount({
 *   year: "甲子",
 *   month: "丙寅",
 *   day: "戊辰",
 *   hour: "庚申",
 * });
 * // { wood: 2, fire: 1, earth: 2, metal: 2, water: 1 }
 * ```
 */
export function computeFiveElementsCount(pillars: {
  year: string;
  month: string;
  day: string;
  hour: string;
}): FiveElementsCount {
  const count: FiveElementsCount = { wood: 0, fire: 0, earth: 0, metal: 0, water: 0 };

  for (const ganZhi of Object.values(pillars)) {
    const stem = ganZhi[0];
    const branch = ganZhi[1];

    const stemElem = stem ? STEM_ELEMENT[stem] : undefined;
    const branchElem = branch ? BRANCH_ELEMENT[branch] : undefined;

    if (stemElem) count[stemElem]++;
    if (branchElem) count[branchElem]++;
  }

  return count;
}
