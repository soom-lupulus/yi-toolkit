import { type EightChar } from "tyme4ts";

/**
 * 获取命宫干支。
 * 命宫代表先天命格、人生方向与根基，由出生月份和时辰推算。
 *
 * @example
 * ```typescript
 * import { getLifePalace } from "@yyh/yi-toolkit";
 *
 * // 假设八字对象 eightChar 已创建
 * getLifePalace(eightChar); // "丙寅"
 * ```
 */
export function getLifePalace(eightChar: EightChar): string {
  return eightChar.getOwnSign().getName();
}

/**
 * 获取身宫干支。
 * 身宫代表后天自我、身体健康与行动力，由出生月份和时辰推算。
 *
 * @example
 * ```typescript
 * import { getBodyPalace } from "@yyh/yi-toolkit";
 *
 * // 假设八字对象 eightChar 已创建
 * getBodyPalace(eightChar); // "戊辰"
 * ```
 */
export function getBodyPalace(eightChar: EightChar): string {
  return eightChar.getBodySign().getName();
}

/**
 * 获取胎元干支。
 * 胎元代表母体孕育时期的影响，反映先天禀赋和潜在特质。
 * 由月柱天干顺推一位、地支顺推三位得到。
 *
 * @example
 * ```typescript
 * import { getFetalOrigin } from "@yyh/yi-toolkit";
 *
 * // 假设八字对象 eightChar 已创建
 * getFetalOrigin(eightChar); // "壬子"
 * ```
 */
export function getFetalOrigin(eightChar: EightChar): string {
  return eightChar.getFetalOrigin().getName();
}

/**
 * 获取胎息干支。
 * 胎息代表更深层的先天能量，由日柱天干与时辰地支组合推算。
 *
 * @example
 * ```typescript
 * import { getFetalBreath } from "@yyh/yi-toolkit";
 *
 * // 假设八字对象 eightChar 已创建
 * getFetalBreath(eightChar); // "丁巳"
 * ```
 */
export function getFetalBreath(eightChar: EightChar): string {
  return eightChar.getFetalBreath().getName();
}
