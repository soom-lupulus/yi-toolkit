import {
  SolarTime,
  ChildLimit,
  Gender as TymeGender,
  type DecadeFortune,
  type Fortune,
} from "tyme4ts";
import type { QiYunDetail, DaYunResult, FortuneInfo, LiuNianInfo, FortuneTimeline } from "../types";

const DECADE_FORTUNE_COUNT = 10;

/**
 * 计算详细的起运信息（含年/月/日/时分量和方向）。
 *
 * 起运（交运）指人从出生到开始行大运的时间间隔。
 * - 阳年男/阴年女 → 顺排（forward），从出生日到下一个节气
 * - 阴年男/阳年女 → 逆排（backward），从出生日到上一个节气
 *
 * @example
 * ```typescript
 * import { SolarTime } from "tyme4ts";
 * import { calculateQiYunDetail } from "@yyh/yi-toolkit";
 *
 * const solarTime = SolarTime.fromYmdHms(1990, 6, 15, 14, 30, 0);
 * const detail = calculateQiYunDetail(solarTime, "male");
 * // { startAge: 4, years: 4, months: 2, days: 8, hours: 0, direction: "forward", startYear: 1994 }
 * ```
 */
export function calculateQiYunDetail(
  birthTime: SolarTime,
  gender: "male" | "female",
): QiYunDetail {
  const tymeGender = gender === "male" ? TymeGender.MAN : TymeGender.WOMAN;
  const childLimit = ChildLimit.fromSolarTime(birthTime, tymeGender);

  const startAge = childLimit.getStartAge();
  const years = childLimit.getYearCount();
  const months = childLimit.getMonthCount();
  const days = childLimit.getDayCount();
  const hours = childLimit.getHourCount();
  const direction = childLimit.isForward() ? "forward" : "backward";
  const startYear = birthTime.getYear() + Math.floor(startAge);

  return { startAge, years, months, days, hours, direction, startYear };
}

/**
 * 计算大运（十年一个周期）。
 *
 * @example
 * ```typescript
 * import { SolarTime } from "tyme4ts";
 * import { calculateDaYun } from "@yyh/yi-toolkit";
 *
 * const solarTime = SolarTime.fromYmdHms(1990, 6, 15, 14, 30, 0);
 * const daYun = calculateDaYun(solarTime, "male");
 * // {
 * //   startAge: 1,
 * //   fortunes: [
 * //     { index: 0, startAge: 8, endAge: 17, ganZhi: "癸未", startYear: 1997, endYear: 2006 },
 * //     { index: 1, startAge: 18, endAge: 27, ganZhi: "甲申", startYear: 2007, endYear: 2016 },
 * //     ...
 * //   ]
 * // }
 * ```
 */
export function calculateDaYun(
  birthTime: SolarTime,
  gender: "male" | "female",
): DaYunResult | undefined {
  try {
    const tymeGender = gender === "male" ? TymeGender.MAN : TymeGender.WOMAN;
    const childLimit = ChildLimit.fromSolarTime(birthTime, tymeGender);
    const fortunes: FortuneInfo[] = [];

    let currentDecadeFortune: DecadeFortune | null =
      childLimit.getStartDecadeFortune();

    for (
      let i = 0;
      i < DECADE_FORTUNE_COUNT && currentDecadeFortune;
      i++
    ) {
      const startAge = currentDecadeFortune.getStartAge();
      const endAge = currentDecadeFortune.getEndAge();
      const startYear = currentDecadeFortune.getStartSixtyCycleYear().getYear();
      const endYear = currentDecadeFortune.getEndSixtyCycleYear().getYear();

      fortunes.push({
        index: i,
        startAge,
        endAge,
        ganZhi: currentDecadeFortune.getSixtyCycle().getName(),
        startYear,
        endYear,
      });

      currentDecadeFortune = currentDecadeFortune.next(1);
    }

    return {
      startAge: childLimit.getStartAge(),
      fortunes,
    };
  } catch (error) {
    console.warn("计算大运时出错:", error);
    return undefined;
  }
}

/**
 * 计算运势时间线（大运 + 流年）。
 *
 * @example
 * ```typescript
 * import { calculateFortuneTimeline } from "@yyh/yi-toolkit";
 *
 * const timeline = calculateFortuneTimeline({
 *   birthTime: new Date(1990, 5, 15, 14, 30),
 *   gender: "male",
 *   endYear: 2030,
 * });
 * // {
 * //   startAge: 1,
 * //   startYear: 1990,
 * //   direction: "forward",
 * //   daYun: [...],
 * //   liuNian: [
 * //     { year: 1990, age: 0, ganZhi: "庚午", fortuneGanZhi: "癸未", activeDaYun: "癸未" },
 * //     ...
 * //   ]
 * // }
 * ```
 */
export function calculateFortuneTimeline(params: {
  birthTime: Date;
  gender: "male" | "female";
  endYear?: number;
  useUTC?: boolean;
}): FortuneTimeline | undefined {
  try {
    const useUTC = params.useUTC ?? true;
    const birthTime = SolarTime.fromYmdHms(
      useUTC ? params.birthTime.getUTCFullYear() : params.birthTime.getFullYear(),
      (useUTC ? params.birthTime.getUTCMonth() : params.birthTime.getMonth()) + 1,
      useUTC ? params.birthTime.getUTCDate() : params.birthTime.getDate(),
      useUTC ? params.birthTime.getUTCHours() : params.birthTime.getHours(),
      useUTC ? params.birthTime.getUTCMinutes() : params.birthTime.getMinutes(),
      0,
    );
    const tymeGender = params.gender === "male" ? TymeGender.MAN : TymeGender.WOMAN;
    const childLimit = ChildLimit.fromSolarTime(birthTime, tymeGender);
    const endYearLimit = params.endYear ?? Number.POSITIVE_INFINITY;
    const daYun: FortuneInfo[] = [];
    const liuNian: LiuNianInfo[] = [];

    let currentDecadeFortune: DecadeFortune | null =
      childLimit.getStartDecadeFortune();

    for (
      let i = 0;
      i < DECADE_FORTUNE_COUNT && currentDecadeFortune;
      i++
    ) {
      const startAge = currentDecadeFortune.getStartAge();
      const endAge = currentDecadeFortune.getEndAge();
      const ganZhi = currentDecadeFortune.getSixtyCycle().getName();
      const startYear = currentDecadeFortune.getStartSixtyCycleYear().getYear();
      const decadeEndYear = currentDecadeFortune.getEndSixtyCycleYear().getYear();

      daYun.push({ index: i, startAge, endAge, ganZhi, startYear, endYear: decadeEndYear });

      let currentYearFortune: Fortune | null =
        currentDecadeFortune.getStartFortune();

      while (currentYearFortune) {
        const year = currentYearFortune.getSixtyCycleYear();
        const solarYear = year.getYear();

        if (solarYear > endYearLimit || solarYear > decadeEndYear) break;

        liuNian.push({
          year: solarYear,
          age: currentYearFortune.getAge(),
          ganZhi: year.getName(),
          fortuneGanZhi: currentYearFortune.getSixtyCycle().getName(),
          activeDaYun: ganZhi,
        });

        currentYearFortune = currentYearFortune.next(1);
      }

      currentDecadeFortune = currentDecadeFortune.next(1);
    }

    return {
      startAge: childLimit.getStartAge(),
      startYear: childLimit.getStartSixtyCycleYear().getYear(),
      direction: childLimit.isForward() ? "forward" : "backward",
      daYun,
      liuNian,
    };
  } catch (error) {
    console.warn("计算大运流年时间线时出错:", error);
    return undefined;
  }
}

/**
 * 将起运详情格式化为中文可读字符串。
 *
 * @example
 * ```typescript
 * import { formatQiYun } from "@yyh/yi-toolkit";
 *
 * formatQiYun({ startAge: 5.2, years: 5, months: 2, days: 8, hours: 0, direction: "forward", startYear: 1995 });
 * // "出生后5年2个月8天起运"
 *
 * formatQiYun({ startAge: 0.5, years: 0, months: 0, days: 15, hours: 6, direction: "backward", startYear: 1990 });
 * // "出生后15天6时起运"
 * ```
 */
export function formatQiYun(detail: QiYunDetail): string {
  const parts: string[] = [];
  if (detail.years > 0) parts.push(`${detail.years}年`);
  if (detail.months > 0) parts.push(`${detail.months}个月`);
  if (detail.days > 0) parts.push(`${detail.days}天`);
  if (detail.hours > 0) parts.push(`${detail.hours}时`);

  if (parts.length === 0) parts.push("0天");
  return `出生后${parts.join("")}起运`;
}
