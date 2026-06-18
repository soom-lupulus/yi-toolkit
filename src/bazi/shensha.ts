import { SixtyCycle, type EightChar, God } from "tyme4ts";

/**
 * 获取基于月柱和日柱的神煞（神杀/吉凶神）。
 * 神煞是八字中的吉凶标志，由月支与日干支的组合推算。
 *
 * @example
 * ```typescript
 * import { getDayGodsByName } from "@yyh/yi-toolkit";
 *
 * getDayGodsByName("癸亥", "癸酉");
 * // ["月德合", "天恩", "五富", "福生", "劫煞", "小耗", "重日", "朱雀"]
 * ```
 */
export function getDayGods(monthPillar: SixtyCycle, dayPillar: SixtyCycle): string[] {
  return God.getDayGods(monthPillar, dayPillar).map((god) => god.getName());
}

/**
 * 根据干支名称获取神煞列表。
 *
 * @example
 * ```typescript
 * import { getDayGodsByName } from "@yyh/yi-toolkit";
 *
 * getDayGodsByName("壬午", "辛亥");
 * // ["天德", "月德", "天医", ...]
 * ```
 */
export function getDayGodsByName(monthPillarName: string, dayPillarName: string): string[] {
  return getDayGods(
    SixtyCycle.fromName(monthPillarName),
    SixtyCycle.fromName(dayPillarName),
  );
}

/**
 * 从八字对象获取神煞（基于月柱和日柱）。
 *
 * @example
 * ```typescript
 * import { getDayGodsByName } from "@yyh/yi-toolkit";
 *
 * // 返回结构示例
 * // ["月德合", "天恩", "五富", "福生", "劫煞", "小耗", "重日", "朱雀"]
 * ```
 */
export function getBaziShenSha(eightChar: EightChar): string[] {
  return getDayGods(eightChar.getMonth(), eightChar.getDay());
}
